/**
 * PX KABEL — B2B RFQ Inquiry Engine & Drag-and-Drop File Upload System
 * Implements Drag & Drop (XLSX, PDF, DWG, CSV up to 25MB), Anti-Spam Honeypot,
 * GDPR / RODO compliance, and Asynchronous Multi-State Submission.
 */
(() => {
  const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024; // 25 MB
  const ALLOWED_EXTENSIONS = ["xlsx", "xls", "pdf", "dwg", "csv", "zip", "doc", "docx"];

  // Backend that accepts the enquiry as multipart/form-data and should reply
  // with JSON { reference: "PX-..." }. Override before this script runs, e.g.
  //   <script>window.PX_RFQ_ENDPOINT = "https://crm.pxkabel.pl/api/rfq";</script>
  // Client-side validation below is a convenience only — the endpoint MUST
  // re-validate every field, enforce the size/extension limits and rate-limit.
  const RFQ_ENDPOINT = window.PX_RFQ_ENDPOINT || "/api/rfq";

  /** Escapes untrusted values before they reach innerHTML. */
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

  const PX_RFQ_ENGINE = {
    selectedFiles: [],

    init() {
      const form = document.getElementById("px-rfq-form");
      if (!form) return;

      this.bindDragAndDrop(form);
      this.bindFormSubmission(form);
    },

    bindDragAndDrop(form) {
      const dropZone = document.getElementById("rfq-drop-zone");
      const fileInput = document.getElementById("rfq-file-input");
      const fileListEl = document.getElementById("rfq-file-list");

      if (!dropZone || !fileInput) return;

      // Click to open file chooser
      dropZone.addEventListener("click", () => {
        fileInput.click();
      });

      // Prevent default drag behaviors on window & zone
      ["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
        dropZone.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
        });
      });

      // Highlight zone on dragover
      ["dragenter", "dragover"].forEach((eventName) => {
        dropZone.addEventListener(eventName, () => {
          dropZone.classList.add("is-dragover");
        });
      });

      ["dragleave", "drop"].forEach((eventName) => {
        dropZone.addEventListener(eventName, () => {
          dropZone.classList.remove("is-dragover");
        });
      });

      // Handle drop
      dropZone.addEventListener("drop", (e) => {
        const dt = e.dataTransfer;
        const files = dt ? Array.from(dt.files) : [];
        this.addFiles(files);
      });

      // Handle file input change
      fileInput.addEventListener("change", (e) => {
        const target = e.target;
        const files = target.files ? Array.from(target.files) : [];
        this.addFiles(files);
      });
    },

    addFiles(newFiles) {
      const errorEl = document.getElementById("rfq-file-error");
      if (errorEl) errorEl.style.display = "none";

      for (const file of newFiles) {
        const ext = file.name.split(".").pop().toLowerCase();
        if (!ALLOWED_EXTENSIONS.includes(ext)) {
          this.showFileError(`Niedozwolony format pliku: .${ext}. Akceptowane formaty: .xlsx, .pdf, .dwg, .csv, .zip.`);
          continue;
        }

        if (file.size > MAX_FILE_SIZE_BYTES) {
          this.showFileError(`Plik ${file.name} przekracza maksymalny dopuszczalny rozmiar 25 MB.`);
          continue;
        }

        // Avoid exact duplicates
        if (!this.selectedFiles.some((f) => f.name === file.name && f.size === file.size)) {
          this.selectedFiles.push(file);
        }
      }

      this.renderFileList();
    },

    removeFile(idx) {
      this.selectedFiles.splice(idx, 1);
      this.renderFileList();
    },

    showFileError(msg) {
      const errorEl = document.getElementById("rfq-file-error");
      if (errorEl) {
        errorEl.textContent = msg;
        errorEl.style.display = "block";
      }
    },

    renderFileList() {
      const fileListEl = document.getElementById("rfq-file-list");
      if (!fileListEl) return;

      if (this.selectedFiles.length === 0) {
        fileListEl.innerHTML = "";
        fileListEl.style.display = "none";
        return;
      }

      fileListEl.style.display = "flex";
      fileListEl.innerHTML = this.selectedFiles.map((file, i) => {
        const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
        return `
          <div class="px-rfq-file-pill">
            <span class="px-rfq-file-icon">📄</span>
            <span class="px-rfq-file-name" title="${esc(file.name)}">${esc(file.name)}</span>
            <span class="px-rfq-file-size">(${sizeMb} MB)</span>
            <button type="button" class="px-rfq-file-remove" data-remove-idx="${i}" aria-label="Usuń plik ${esc(file.name)}">×</button>
          </div>
        `;
      }).join("");

      // Bind remove buttons
      const removeBtns = fileListEl.querySelectorAll("[data-remove-idx]");
      removeBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const idx = parseInt(btn.getAttribute("data-remove-idx"), 10);
          this.removeFile(idx);
        });
      });
    },

    bindFormSubmission(form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const errorBanner = document.getElementById("rfq-form-error");
        const submitBtn = document.getElementById("rfq-submit-btn");
        const submitBtnText = document.getElementById("rfq-submit-btn-text");
        const submitBtnSpinner = document.getElementById("rfq-submit-spinner");
        const successCard = document.getElementById("rfq-success-card");
        const formFieldsWrap = document.getElementById("rfq-fields-wrap");

        if (errorBanner) errorBanner.style.display = "none";

        // 1. Anti-spam honeypot check
        const hpInput = form.querySelector("input[name='fax_website_hp']");
        if (hpInput && hpInput.value.trim() !== "") {
          console.warn("Spam submission blocked by honeypot.");
          return;
        }

        // 2. Form field extraction & validation
        const company = form.querySelector("[name='company']")?.value.trim();
        const phone = form.querySelector("[name='phone']")?.value.trim();
        const email = form.querySelector("[name='email']")?.value.trim();
        const message = form.querySelector("[name='message']")?.value.trim();
        const rodoConsent = form.querySelector("[name='rodo_consent']")?.checked;

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
          this.showFormError("Proszę podać poprawny adres firmowy e-mail (np. nazwisko@firma.pl).");
          return;
        }

        if (!phone || phone.length < 7) {
          this.showFormError("Proszę podać numer telefonu kontaktowego do koordynacji wyceny.");
          return;
        }

        if (!rodoConsent) {
          this.showFormError("Wymagana jest zgoda na przetwarzanie danych w celu przygotowania oferty B2B.");
          return;
        }

        // 3. UI Loading state
        if (submitBtn) submitBtn.disabled = true;
        if (submitBtnText) submitBtnText.textContent = "Rezerwacja stanów i wysyłanie...";
        if (submitBtnSpinner) submitBtnSpinner.style.display = "inline-block";

        // Build FormData
        const formData = new FormData(form);
        this.selectedFiles.forEach((file, i) => {
          formData.append(`attachment_${i}`, file, file.name);
        });

        // 4. Real submission. The success screen is shown ONLY after the backend has
        //    actually accepted the enquiry — never on a timer — so a failed send can
        //    never be presented to the customer as a booked RFQ.
        try {
          const response = await fetch(RFQ_ENDPOINT, {
            method: "POST",
            body: formData,
            headers: { "Accept": "application/json" }
          });

          if (!response.ok) {
            throw new Error(`RFQ endpoint responded ${response.status}`);
          }

          // Reference number comes from the backend; the local fallback is only a
          // display placeholder for backends that do not return one.
          let refCode = `PX-${Math.floor(1000 + Math.random() * 9000)}-${new Date().getFullYear()}`;
          try {
            const payload = await response.json();
            if (payload && payload.reference) refCode = String(payload.reference);
          } catch (parseErr) {
            /* backend returned no JSON body — keep the placeholder */
          }

          // Display success state
          if (formFieldsWrap) formFieldsWrap.style.display = "none";
          if (successCard) {
            successCard.style.display = "flex";
            const refEl = document.getElementById("rfq-success-ref");
            if (refEl) refEl.textContent = refCode;
          }

          // Reset files
          this.selectedFiles = [];
          this.renderFileList();
          form.reset();

          // Bind "Submit another"
          const resetBtn = document.getElementById("rfq-reset-btn");
          if (resetBtn) {
            resetBtn.onclick = (ev) => {
              ev.preventDefault();
              if (successCard) successCard.style.display = "none";
              if (formFieldsWrap) formFieldsWrap.style.display = "grid";
              if (submitBtn) submitBtn.disabled = false;
              if (submitBtnText) submitBtnText.textContent = "Uzyskaj kalkulację i rezerwację magazynową ›";
              if (submitBtnSpinner) submitBtnSpinner.style.display = "none";
            };
          }
        } catch (err) {
          console.error("RFQ submission failed:", err);
          this.showFormError("Wystąpił błąd podczas wysyłania. Prosimy o bezpośredni kontakt telefoniczny: +48 783 828 373.");
          if (submitBtn) submitBtn.disabled = false;
          if (submitBtnText) submitBtnText.textContent = "Uzyskaj kalkulację i rezerwację magazynową ›";
          if (submitBtnSpinner) submitBtnSpinner.style.display = "none";
        }
      });
    },

    showFormError(msg) {
      const errorBanner = document.getElementById("rfq-form-error");
      if (errorBanner) {
        errorBanner.textContent = msg;
        errorBanner.style.display = "block";
        errorBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  };

  window.PX_RFQ_ENGINE = PX_RFQ_ENGINE;
})();
