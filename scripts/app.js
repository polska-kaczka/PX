/**
 * PX Kabel — Main Application & Component Controller
 */
(() => {
  const PX_APP = {
    getInitialState() {
      return {
        filter: "Wszystkie",
        active: "Metryki",
        activeLayer: 0
      };
    },

    _modulesInitialised: false,
    _pendingInit: false,

    /**
     * The component can mount before the deferred module scripts have executed.
     * Every block below used to be guarded by `if (window.X)`, so on a cold load the
     * later modules — download hub, RFQ engine, search modal — were silently skipped:
     * the documentation list stayed empty and Ctrl+K did nothing.
     *
     * Initialisation is therefore all-or-nothing. If any module is still missing we
     * wait for `load` and run the whole sequence exactly once, which also guarantees
     * no listener is ever bound twice.
     */
    mount(component) {
      const modules = [
        "PX_DATA", "PX_ANIM", "PX_LOGISTICS_MAP", "PX_CABLE_PLAYER",
        "PX_CALCULATOR", "PX_DOWNLOAD_HUB", "PX_RFQ_ENGINE", "PX_SEARCH_MODAL"
      ];

      if (this._modulesInitialised) return;

      const missing = modules.filter((name) => !window[name]);
      if (missing.length) {
        if (!this._pendingInit) {
          this._pendingInit = true;
          window.addEventListener("load", () => {
            this._pendingInit = false;
            this.mount(component);
          }, { once: true });
        }
        return;
      }

      this._modulesInitialised = true;
      this.initModules(component);
    },

    initModules(component) {
      if (window.PX_ANIM) {
        component._onScroll = window.PX_ANIM.initScrollSpy?.(component);
        component._revealIo = window.PX_ANIM.initScrollReveals?.();
        component._countIos = window.PX_ANIM.initCountingCounters?.();
        window.PX_ANIM.initSpotlightCards?.();
        window.PX_ANIM.initHeroVideoReveal?.();
        window.PX_ANIM.initBentoHeroVideo?.();
        window.PX_ANIM.initHeaderSearchOffset?.();
        window.PX_ANIM.initAppleMegaMenu?.();
        window.PX_ANIM.initMobileMenu?.();
        window.PX_ANIM.initMobileFilterSelect?.(component);
        window.PX_ANIM.initProductViewToggle?.();
        window.PX_ANIM.initFaqAccordion?.();
      }

      if (window.PX_LOGISTICS_MAP) {
        window.PX_LOGISTICS_MAP.init?.();
      }

      if (window.PX_CABLE_PLAYER) {
        window.PX_CABLE_PLAYER.init?.(component);
      }

      if (window.PX_CALCULATOR) {
        window.PX_CALCULATOR.init?.();
      }

      if (window.PX_DOWNLOAD_HUB) {
        window.PX_DOWNLOAD_HUB.init?.();
      }

      if (window.PX_RFQ_ENGINE) {
        window.PX_RFQ_ENGINE.init?.();
      }

      if (window.PX_SEARCH_MODAL) {
        window.PX_SEARCH_MODAL.init?.();
      }

      this.injectFaqSchema();
    },

    /**
     * Emits FAQPage structured data from the single source of truth in PX_DATA.
     * Generated rather than hand-written in the HTML head so the schema can never
     * drift away from the questions actually rendered on the page.
     */
    injectFaqSchema() {
      if (document.getElementById("px-faq-schema")) return;

      const faqs = (window.PX_DATA && window.PX_DATA.FAQ_DATA) || [];
      if (!faqs.length) return;

      const schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a }
        }))
      };

      const script = document.createElement("script");
      script.id = "px-faq-schema";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    },

    unmount(component) {
      this._modulesInitialised = false;
      if (component?._onScroll) {
        // The same throttled handler is bound to both events in initScrollSpy.
        window.removeEventListener("scroll", component._onScroll);
        window.removeEventListener("resize", component._onScroll);
      }
      if (component?._revealIo?.disconnect) {
        component._revealIo._px_mo?.disconnect?.();
        component._revealIo.disconnect();
      }
      if (Array.isArray(component?._countIos)) {
        component._countIos.forEach((io) => io?.disconnect?.());
      }
      if (window.PX_CABLE_PLAYER?.dispose) {
        window.PX_CABLE_PLAYER.dispose();
      }
    },

    renderVals(component) {
      const data = window.PX_DATA || {};
      const layers = data.ANATOMY_LAYERS || [];
      const allProducts = data.ALL_PRODUCTS || [];
      const cats = [
        "Wszystkie",
        "Fotowoltaika (PV)",
        "Kable Pancerne SWA",
        "Bezhalogenowe (LSOH)",
        "Energetyka N/N",
        "Średnie Napięcie S/N",
        "Napowietrzne AsXSn",
        "Przewody Giętkie",
        "Instalacyjne & Sygnałowe"
      ];

      const sel = component.state.filter || "Wszystkie";

      // Synchronize mobile select
      const mobileSelect = document.getElementById("px-mobile-filter-select");
      if (mobileSelect && mobileSelect.value !== sel) {
        mobileSelect.value = sel;
      }

      const shown = sel === "Wszystkie"
        ? allProducts
        : allProducts.filter((p) => p.cat === sel);

      const activeIdx = component.state.activeLayer ?? 0;
      const activeLayerData = layers[activeIdx] || layers[0] || {};

      const anatomyLayers = layers.map((l, i) => {
        const isSel = i === activeIdx;
        return {
          ...l,
          label: l.name,
          delta: l.num,
          selected: isSel,
          onClick: () => {
            if (window.PX_CABLE_PLAYER) {
              window.PX_CABLE_PLAYER.playToLayer(i, component);
            } else {
              component.setState({ activeLayer: i });
            }
          },
        };
      });

      return {
        no: false,
        n14: 14,
        n18: 18,
        onDarkSecondary: { style: { color: "#f5f5f7", borderColor: "rgba(255, 255, 255, 0.18)", borderRadius: "980px" } },
        quoteTone: { style: { background: "transparent", border: "none", borderRadius: "0", boxShadow: "none" } },
        subNavLinks: [
          "Metryki",
          "Architektura 3D",
          "Kalkulator",
          "Katalog Kabli",
          "Logistyka & Bębny",
          "Dokumentacja DoP",
          "Realizacje",
          "FAQ",
          "Kontakt B2B"
        ],
        activeSection: component.state.active,
        heroSpecsLoop: data.HERO_SPECS_LOOP || [],
        activeLayerNum: activeLayerData.num,
        activeLayerName: activeLayerData.name,
        activeLayerCategory: activeLayerData.category,
        activeLayerSummary: activeLayerData.summary,
        activeLayerSpecLabel: activeLayerData.specLabel,
        activeLayerSpecVal: activeLayerData.specVal,
        activeLayerMaterial: activeLayerData.material,
        activeLayerBenefit: activeLayerData.benefit,
        anatomyLayers,
        metrics: data.METRICS || [],
        filters: cats.map((c) => {
          const n = c === "Wszystkie"
            ? allProducts.length
            : allProducts.filter((p) => p.cat === c).length;
          return {
            label: c,
            delta: n + (n === 1 ? " typ" : (n >= 2 && n <= 4 ? " typy" : " typów")),
            selected: sel === c,
            onClick: () => component.setState({ filter: c }),
          };
        }),
        shownProducts: shown,
        techCableTable: data.TECHNICAL_CABLE_TABLE || [],
        navSections: data.NAV_SECTIONS || [],
        lanes: data.LANES || [],
        certs: data.CERTS || [],
        contacts: data.CONTACTS || [],
        caseStudies: data.CASE_STUDIES || [],
        faqData: data.FAQ_DATA || [],
        footerColumns: (data.FOOTER_COLUMNS || []).map((col) => ({
          title: col.title || "",
          items: Array.isArray(col.items)
            ? col.items
            : (Array.isArray(col.links) ? col.links.map((l) => typeof l === "string" ? l : (l.label || "")) : [])
        })),
        footerLinks: (data.FOOTER_LINKS || []).map((l) => typeof l === "string" ? l : (l.label || "")),
        corporate: data.CORPORATE_INFO || {}
      };
    }
  };

  window.PX_APP = PX_APP;
})();
