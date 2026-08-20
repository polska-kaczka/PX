/**
 * PX Kabel — Animations, Scroll Observers, FAQ Accordion, View Toggles & Mobile Controls
 */
(() => {
  const PX_ANIM = {
    scrollTo(id) {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },

    initScrollSpy(component) {
      const sectionDefs = [
        ["Metryki", "metrics"],
        ["Architektura 3D", "anatomy"],
        ["Kalkulator", "calculator"],
        ["Katalog Kabli", "products"],
        ["Logistyka & Bębny", "logistics"],
        ["Dokumentacja DoP", "documentation"],
        ["Realizacje", "case-studies"],
        ["FAQ", "faq"],
        ["Kontakt B2B", "contact"]
      ];

      const subnav = document.querySelector('x-import[component-from-global-scope*="SubNav"]');
      const subNavHost = document.getElementById("px-sticky-subnav") || document.querySelector('x-import[component-from-global-scope*="SubNav"] > div');

      const secEls = sectionDefs.map(([label, id]) => ({ label, el: document.getElementById(id) })).filter(s => s.el);
      const darkEls = Array.from(document.querySelectorAll("#top, #logistics, [data-dark='true'], .px-dark-section"));

      const onScroll = () => {
        const scrollY = window.scrollY || window.pageYOffset || 0;
        let cur = sectionDefs[0][0];

        for (let i = 0; i < secEls.length; i++) {
          const top = secEls[i].el.offsetTop;
          if (scrollY + 120 >= top) {
            cur = secEls[i].label;
          }
        }

        if (component?.state?.active !== cur) {
          if (component?.state) component.state.active = cur;
          if (subnav) subnav.setAttribute("active", cur);
        }

        let isDark = false;
        for (let i = 0; i < darkEls.length; i++) {
          const top = darkEls[i].offsetTop;
          const bottom = top + darkEls[i].offsetHeight;
          if (scrollY + 54 >= top && scrollY + 26 <= bottom) {
            isDark = true;
            break;
          }
        }
        if (subNavHost) {
          subNavHost.setAttribute("data-subnav-theme", isDark ? "dark" : "light");
        }
      };

      let ticking = false;
      const onScrollThrottled = () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          onScroll();
          ticking = false;
        });
      };

      window.addEventListener("scroll", onScrollThrottled, { passive: true });
      window.addEventListener("resize", onScrollThrottled, { passive: true });
      onScroll();
      return onScrollThrottled;
    },

    initScrollReveals() {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce || !("IntersectionObserver" in window)) {
        document.querySelectorAll("[data-reveal]").forEach((n) => {
          n.classList.add("px-revealed");
          n.style.opacity = "1";
          n.style.transform = "none";
        });
        return null;
      }

      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !e.target.dataset.revealed) {
            e.target.dataset.revealed = "1";
            io.unobserve(e.target);
            const sibs = Array.from(e.target.parentElement ? e.target.parentElement.querySelectorAll(":scope > [data-reveal]") : []);
            const i = Math.max(0, sibs.indexOf(e.target));
            const delayMs = Math.min(i * 40, 200);
            setTimeout(() => {
              e.target.classList.add("px-revealed");
              e.target.style.opacity = "1";
            }, delayMs);
          }
        });
      }, { rootMargin: "300px 0px 150px 0px", threshold: 0.01 });

      const observeNodes = () => {
        document.querySelectorAll("[data-reveal]:not([data-revealed='1'])").forEach((n) => {
          io.observe(n);
        });
      };

      observeNodes();

      if ("MutationObserver" in window) {
        const mo = new MutationObserver(() => {
          observeNodes();
        });
        [
          document.getElementById("px-docs-list"),
          document.querySelector(".px-grid-products"),
          document.querySelector(".px-grid-lanes"),
          document.querySelector(".px-case-grid"),
          document.getElementById("px-products-table-view")
        ].filter(Boolean).forEach((node) => {
          mo.observe(node, { childList: true, subtree: true });
        });
        io._px_mo = mo;
      }

      setTimeout(() => {
        if (document.querySelector("[data-reveal][data-revealed='1']")) return;
        document.querySelectorAll("[data-reveal]").forEach((n) => {
          n.classList.add("px-revealed");
          n.style.opacity = "1";
        });
      }, 1200);

      return io;
    },

    initCountingCounters() {
      const containerIds = ["metrics", "logistics"];
      const observers = [];
      containerIds.forEach((id) => {
        const sect = document.getElementById(id);
        if (!sect) return;
        let triggered = false;
        const io = new IntersectionObserver((entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting && !triggered) {
              triggered = true;
              io.unobserve(sect);
              const els = Array.from(e.target.querySelectorAll("[data-count-to]"));
              els.forEach((el, i) => PX_ANIM.countUp(el, 0.05 + i * 0.06));
            }
          });
        }, { threshold: 0.15 });
        io.observe(sect);
        observers.push(io);
      });
      return observers;
    },

    countUp(el, delay = 0) {
      const to = parseFloat(el.getAttribute("data-count-to"));
      const suffix = el.getAttribute("data-count-suffix") || "";
      const decimals = parseInt(el.getAttribute("data-count-decimals") || "0", 10);
      const comma = el.getAttribute("data-count-comma") === "true";
      if (!isFinite(to)) return;

      if (el._countRaf) {
        cancelAnimationFrame(el._countRaf);
        el._countRaf = null;
      }

      const dur = 1400;
      const start = performance.now() + delay * 1000;
      const fmt = (v) => {
        let s = v.toFixed(decimals);
        if (comma) {
          const [i, d] = s.split(".");
          s = i.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (d ? "." + d : "");
        }
        return s + suffix;
      };

      const tick = (t) => {
        if (t < start) {
          el._countRaf = requestAnimationFrame(tick);
          return;
        }
        const p = Math.min(1, Math.max(0, (t - start) / dur));
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(to * eased);
        if (p < 1) {
          el._countRaf = requestAnimationFrame(tick);
        } else {
          el.textContent = fmt(to);
          el._countRaf = null;
        }
      };
      el._countRaf = requestAnimationFrame(tick);
    },

    initSpotlightCards() {
      const attachListeners = () => {
        const cards = document.querySelectorAll(".px-grid-products article, .px-bento-hero, .px-bento-facts, .px-calc-card, .px-doc-card, .px-case-card");
        cards.forEach((card) => {
          if (card._hasSpotlight) return;
          card._hasSpotlight = true;

          card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
            card.style.setProperty("--spotlight-opacity", "1");
          });

          card.addEventListener("mouseleave", () => {
            card.style.setProperty("--spotlight-opacity", "0");
          });
        });
      };

      attachListeners();
      const grid = document.querySelector(".px-grid-products");
      if (grid && window.MutationObserver) {
        const mo = new MutationObserver(() => attachListeners());
        mo.observe(grid, { childList: true, subtree: true });
      }
    },

    initHeroVideoReveal() {
      const heroVideo = document.querySelector(".px-hero-video");
      const heroSection = document.getElementById("top");
      if (!heroSection) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const revealHero = () => {
        if (heroSection.classList.contains("px-hero-revealed")) return;
        heroSection.classList.add("px-hero-revealed");
      };

      if (heroVideo) {
        // Explicitly enforce direct MP4 video playback
        heroVideo.muted = true;
        heroVideo.defaultMuted = true;
        heroVideo.playsInline = true;
        heroVideo.loop = true;
        heroVideo.autoplay = true;

        const tryPlay = () => {
          try {
            const p = heroVideo.play();
            if (p !== undefined) {
              p.catch(() => {
                // If browser autoplay restriction occurs, reveal text and attach user gesture trigger
                revealHero();
                const unlock = () => {
                  heroVideo.play().catch(() => {});
                  document.removeEventListener("click", unlock);
                  document.removeEventListener("touchstart", unlock);
                  document.removeEventListener("scroll", unlock);
                };
                document.addEventListener("click", unlock, { once: true, passive: true });
                document.addEventListener("touchstart", unlock, { once: true, passive: true });
                document.addEventListener("scroll", unlock, { once: true, passive: true });
              });
            }
          } catch (e) {}
        };

        tryPlay();

        const onTimeUpdate = () => {
          if (heroVideo.currentTime >= 1.8 || heroVideo.ended) {
            revealHero();
            heroVideo.removeEventListener("timeupdate", onTimeUpdate);
          }
        };
        heroVideo.addEventListener("timeupdate", onTimeUpdate);
      }

      // Fallback timer guarantees text reveal if video event is delayed
      setTimeout(revealHero, 2000);

      // 3. User interaction or scrolling triggers text entrance instantly
      const onUserInteraction = () => {
        revealHero();
        window.removeEventListener("scroll", onUserInteraction);
        window.removeEventListener("touchstart", onUserInteraction);
        window.removeEventListener("keydown", onUserInteraction);
      };
      window.addEventListener("scroll", onUserInteraction, { passive: true });
      window.addEventListener("touchstart", onUserInteraction, { passive: true });
      window.addEventListener("keydown", onUserInteraction, { passive: true });
    },

    initBentoHeroVideo() {
      const heroVideo = document.querySelector(".px-bento-hero video");
      if (!heroVideo) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        heroVideo.removeAttribute("autoplay");
        heroVideo.pause();
        return;
      }

      const attachAndPlay = () => {
        const dataSrc = heroVideo.getAttribute("data-src");
        if (dataSrc && !heroVideo.getAttribute("src")) {
          heroVideo.setAttribute("src", dataSrc);
          heroVideo.load();
        }
        try {
          const p = heroVideo.play();
          if (p !== undefined) p.catch(() => {});
        } catch (e) {}
      };

      if (!("IntersectionObserver" in window)) {
        attachAndPlay();
        return;
      }

      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            attachAndPlay();
          } else {
            heroVideo.pause();
          }
        });
      }, { rootMargin: "50px 0px" });

      io.observe(heroVideo);
    },

    initProductViewToggle() {
      const bentoBtn = document.getElementById("px-toggle-bento-view");
      const tableBtn = document.getElementById("px-toggle-table-view");
      const bentoWrap = document.getElementById("px-products-bento-view");
      const tableWrap = document.getElementById("px-products-table-view");

      if (!bentoBtn || !tableBtn || !bentoWrap || !tableWrap) return;

      bentoBtn.addEventListener("click", () => {
        bentoBtn.classList.add("is-active");
        tableBtn.classList.remove("is-active");
        bentoWrap.style.display = "block";
        tableWrap.style.display = "none";
      });

      tableBtn.addEventListener("click", () => {
        tableBtn.classList.add("is-active");
        bentoBtn.classList.remove("is-active");
        bentoWrap.style.display = "none";
        tableWrap.style.display = "block";
      });

      // Bind Table RFQ quick buttons
      document.querySelectorAll(".px-table-rfq-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          const code = btn.getAttribute("data-cable-code") || "";
          const type = btn.getAttribute("data-cable-type") || "";
          const norm = btn.getAttribute("data-cable-norm") || "";

          const msgArea = document.getElementById("contact-message");
          if (msgArea) {
            msgArea.value = `Dzień dobry,\nProszę o przygotowanie wyceny hurtowej i potwierdzenie dostępności magazynowej dla pozycji:\n\n• Kod produktu: ${code}\n• Typ kabla: ${type}\n• Norma: ${norm}\n\nMiejsce dostawy: plac budowy w Polsce. Proszę o uwzględnienie bębnów i transportu DDP.`;
          }

          const contact = document.getElementById("contact");
          if (contact) {
            contact.scrollIntoView({ behavior: "smooth", block: "start" });
            setTimeout(() => {
              if (msgArea) {
                msgArea.focus();
                msgArea.style.borderColor = "#2997ff";
                msgArea.style.boxShadow = "0 0 20px rgba(41, 151, 255, 0.4)";
                setTimeout(() => { msgArea.style.boxShadow = "none"; }, 1800);
              }
            }, 600);
          }
        });
      });
    },

    initFaqAccordion() {
      const faqItems = document.querySelectorAll(".px-faq-item");
      if (!faqItems.length) return;

      faqItems.forEach((item) => {
        const btn = item.querySelector(".px-faq-trigger");
        const body = item.querySelector(".px-faq-body");
        if (!btn || !body) return;

        btn.addEventListener("click", () => {
          const isExpanded = btn.getAttribute("aria-expanded") === "true";
          
          faqItems.forEach((other) => {
            if (other !== item) {
              const otherBtn = other.querySelector(".px-faq-trigger");
              const otherBody = other.querySelector(".px-faq-body");
              if (otherBtn && otherBody) {
                otherBtn.setAttribute("aria-expanded", "false");
                otherBody.style.maxHeight = "0px";
                other.classList.remove("is-open");
              }
            }
          });

          if (isExpanded) {
            btn.setAttribute("aria-expanded", "false");
            body.style.maxHeight = "0px";
            item.classList.remove("is-open");
          } else {
            btn.setAttribute("aria-expanded", "true");
            body.style.maxHeight = `${body.scrollHeight}px`;
            item.classList.add("is-open");
          }
        });
      });
    },

    initMobileMenu() {
      const trigger = document.getElementById("px-mobile-menu-trigger");
      const dropdown = document.getElementById("px-mobile-dropdown");
      if (!trigger || !dropdown) return;

      const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

      const trapFocus = (e) => {
        if (e.key !== "Tab" || !dropdown.classList.contains("is-active")) return;
        const items = Array.from(dropdown.querySelectorAll(FOCUSABLE));
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      };

      const openDropdown = () => {
        dropdown.classList.add("is-active");
        document.body.classList.add("px-mobile-menu-open");
        trigger.setAttribute("aria-expanded", "true");
        dropdown.setAttribute("aria-hidden", "false");
        document.addEventListener("keydown", trapFocus);
        let attempts = 0;
        const focusFirst = () => {
          const first = dropdown.querySelector(FOCUSABLE);
          if (!first) return;
          first.focus();
          if (document.activeElement !== first && attempts++ < 10) {
            requestAnimationFrame(focusFirst);
          }
        };
        requestAnimationFrame(focusFirst);
      };

      const closeDropdown = () => {
        const hadFocusInside = dropdown.contains(document.activeElement) ||
          document.activeElement === document.body;
        dropdown.classList.remove("is-active");
        document.body.classList.remove("px-mobile-menu-open");
        trigger.setAttribute("aria-expanded", "false");
        dropdown.setAttribute("aria-hidden", "true");
        document.removeEventListener("keydown", trapFocus);
        if (hadFocusInside) trigger.focus();
      };

      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = dropdown.classList.contains("is-active");
        if (isOpen) {
          closeDropdown();
        } else {
          openDropdown();
        }
      });

      const navLinks = dropdown.querySelectorAll("a[href^='#']");
      navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
          const href = link.getAttribute("href");
          if (href && href.startsWith("#")) {
            e.preventDefault();
            closeDropdown();
            const targetId = href.substring(1);
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
              setTimeout(() => {
                targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
              }, 120);
            }
          }
        });
      });

      document.addEventListener("click", (e) => {
        if (dropdown.classList.contains("is-active") && !dropdown.contains(e.target) && !trigger.contains(e.target)) {
          closeDropdown();
        }
      });

      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && dropdown.classList.contains("is-active")) {
          closeDropdown();
        }
      });
    },

    initAppleMegaMenu() {
      const navItems = document.querySelectorAll(".px-nav-item[data-menu-tab]");
      const menuWrapper = document.getElementById("px-mega-menu-wrapper");
      const panes = document.querySelectorAll(".px-mega-pane[data-menu-pane]");
      const overlay = document.getElementById("px-nav-backdrop-overlay");
      if (!navItems.length || !menuWrapper) return;

      let closeTimeout = null;
      let currentTab = null;
      const CLOSE_DELAY = 150; // 150ms closing debounce delay

      const openTab = (tabName) => {
        if (closeTimeout) {
          clearTimeout(closeTimeout);
          closeTimeout = null;
        }

        menuWrapper.classList.add("is-open");
        document.body.classList.add("px-mega-menu-open");

        navItems.forEach((item) => {
          const isTarget = item.getAttribute("data-menu-tab") === tabName;
          const trigger = item.querySelector(".px-nav-trigger");
          if (isTarget) {
            item.classList.add("is-active");
            if (trigger) trigger.setAttribute("aria-expanded", "true");
          } else {
            item.classList.remove("is-active");
            if (trigger) trigger.setAttribute("aria-expanded", "false");
          }
        });

        panes.forEach((pane) => {
          const isTarget = pane.getAttribute("data-menu-pane") === tabName;
          if (isTarget) {
            pane.classList.add("is-active");
          } else {
            pane.classList.remove("is-active");
          }
        });

        currentTab = tabName;
      };

      const closeMenu = () => {
        if (closeTimeout) {
          clearTimeout(closeTimeout);
          closeTimeout = null;
        }

        menuWrapper.classList.remove("is-open");
        document.body.classList.remove("px-mega-menu-open");

        navItems.forEach((item) => {
          item.classList.remove("is-active");
          const trigger = item.querySelector(".px-nav-trigger");
          if (trigger) trigger.setAttribute("aria-expanded", "false");
        });

        panes.forEach((pane) => {
          pane.classList.remove("is-active");
        });

        currentTab = null;
      };

      const scheduleClose = () => {
        if (closeTimeout) clearTimeout(closeTimeout);
        closeTimeout = setTimeout(() => {
          closeMenu();
        }, CLOSE_DELAY);
      };

      const cancelClose = () => {
        if (closeTimeout) {
          clearTimeout(closeTimeout);
          closeTimeout = null;
        }
      };

      // 1. Attach Hover & Focus to Nav Bar items
      navItems.forEach((item) => {
        const tabName = item.getAttribute("data-menu-tab");
        const trigger = item.querySelector(".px-nav-trigger");

        item.addEventListener("mouseenter", () => {
          cancelClose();
          openTab(tabName);
        });

        item.addEventListener("mouseleave", () => {
          scheduleClose();
        });

        if (trigger) {
          trigger.addEventListener("focus", () => {
            cancelClose();
            openTab(tabName);
          });

          trigger.addEventListener("click", (e) => {
            e.preventDefault();
            if (currentTab === tabName && menuWrapper.classList.contains("is-open")) {
              closeMenu();
            } else {
              openTab(tabName);
            }
          });
        }
      });

      // 2. Attach Hover & Focus to Mega Menu Panel Container
      menuWrapper.addEventListener("mouseenter", () => {
        cancelClose();
      });

      menuWrapper.addEventListener("mouseleave", () => {
        scheduleClose();
      });

      menuWrapper.addEventListener("focusin", () => {
        cancelClose();
      });

      menuWrapper.addEventListener("focusout", (e) => {
        if (!menuWrapper.contains(e.relatedTarget)) {
          scheduleClose();
        }
      });

      // 3. Smooth Anchor scroll & auto-close on card link click
      const megaLinks = menuWrapper.querySelectorAll("a[href^='#']");
      megaLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
          const href = link.getAttribute("href");
          if (href && href.startsWith("#") && href.length > 1) {
            e.preventDefault();
            closeMenu();
            const targetId = href.substring(1);
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
              setTimeout(() => {
                targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
              }, 60);
            }
          }
        });
      });

      // 4. Overlay click closes menu
      if (overlay) {
        overlay.addEventListener("click", () => {
          closeMenu();
        });
      }

      // 5. Global Escape key closes menu
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && menuWrapper.classList.contains("is-open")) {
          closeMenu();
        }
      });
    },

    initMobileFilterSelect(component) {
      const select = document.getElementById("px-mobile-filter-select");
      if (!select) return;

      if (component?.state?.filter) {
        select.value = component.state.filter;
      }

      select.onchange = (e) => {
        const val = e.target.value;
        if (component && typeof component.setState === "function") {
          component.setState({ filter: val });
        }
      };
    }
  };

  window.PX_ANIM = PX_ANIM;
})();
