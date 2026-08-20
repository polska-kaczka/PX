/**
 * PX Kabel — Fullscreen 100vw x 100vh Apple Pro 3D Cable Breakdown Video Animation Engine
 * - Plays hardware-accelerated 60fps video from `content/Kabel_anim1.mp4`.
 * - Automatically triggers playback as soon as the section scrolls into view.
 * - Dynamically slows down (smooth decelerated hold) when each cable layer is showcased.
 * - Concludes with video blur, fading in the central marketing headline + replay button.
 * - Replays smoothly via replay button or step indicators.
 */
(() => {
  const LAYER_TIMESTAMPS = [0.9, 2.8, 4.8, 6.8]; // Seconds in the clip for layers 0, 1, 2, 3
  const TOTAL_DURATION = 8.0; // Seconds

  const prefersReducedMotion = () =>
    !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const PX_CABLE_PLAYER = {
    video: null,
    componentRef: null,
    activeLayerIndex: 0,
    currentProgress: 0,
    targetPlaybackRate: 1.0,
    currentPlaybackRate: 1.0,
    _isPlaying: false,
    _hasPlayedInCurrentView: false,
    _triggerIo: null,
    _rafId: null,
    _scrollHandler: null,

    init(component) {
      this.componentRef = component;
      this.video = document.getElementById("cable-video");

      if (!this.video) {
        if (this._initRetries === undefined) this._initRetries = 0;
        if (this._initRetries < 40) {
          this._initRetries++;
          setTimeout(() => this.init(component), 50);
        } else {
          console.warn("cable-video element not found in DOM");
        }
        return;
      }
      this._initRetries = 0;

      if (this._initialised) return;
      this._initialised = true;

      // 1. Configure video element for maximum performance & mobile autoplay
      this.video.muted = true;
      this.video.defaultMuted = true;
      this.video.playsInline = true;
      this.video.setAttribute("playsinline", "");
      this.video.setAttribute("muted", "");
      this.video.loop = false;
      this.video.preload = "auto";
      this.video.playbackRate = 1.0;

      // 2. Bind video events & continuous smooth loop
      this.bindVideoEvents();

      // 3. Step indicator clicks
      this.initStepIndicatorClicks();

      // 4. Replay button clicks
      this.initReplayButton();

      // 5. Setup reliable intersection / scroll trigger
      this.initVisibilityTrigger();

      // 6. Ensure all callout cards start hidden until playback begins
      this.hideAllStoryBlocks();
      this.updateHudAndLayers(0);

      // 7. Reduced motion: no playback — show the end state immediately
      if (prefersReducedMotion()) {
        this._hasPlayedInCurrentView = true;
        this.video.removeAttribute("autoplay");
        this.showStaticEndState();
      }
    },

    dispose() {
      if (this._rafId) {
        cancelAnimationFrame(this._rafId);
        this._rafId = null;
      }
      if (this._triggerIo) {
        this._triggerIo.disconnect();
        this._triggerIo = null;
      }
      if (this._scrollHandler) {
        window.removeEventListener("scroll", this._scrollHandler);
        this._scrollHandler = null;
      }
      if (this.video) {
        this.video.pause();
        this.video = null;
      }
      this._initialised = false;
      this.componentRef = null;
    },

    showStaticEndState() {
      if (this.video) {
        const seek = () => {
          try {
            this.video.currentTime = Math.max(0, (this.video.duration || TOTAL_DURATION) - 0.05);
          } catch (e) {}
        };
        if (this.video.readyState >= 1) seek();
        else this.video.addEventListener("loadedmetadata", seek, { once: true });
      }
      this.updateHudAndLayers(1);
      this.showFinaleOverlay();
    },

    bindVideoEvents() {
      if (!this.video) return;

      const onTick = () => {
        if (!this.video) return;

        const duration = this.video.duration || TOTAL_DURATION;
        const curTime = this.video.currentTime || 0;
        const progress = Math.min(1, Math.max(0, curTime / duration));
        this.currentProgress = progress;

        this.updateDynamicPlaybackRate(curTime);
        this.updateHudAndLayers(progress);

        if (curTime >= duration - 0.08 || this.video.ended) {
          if (!this.video.paused) {
            this.video.pause();
          }
          this.onPlaybackComplete();
          return;
        }

        if (!this.video.paused) {
          this._rafId = requestAnimationFrame(onTick);
        }
      };

      this.video.addEventListener("play", () => {
        this._isPlaying = true;
        if (this._rafId) cancelAnimationFrame(this._rafId);
        this._rafId = requestAnimationFrame(onTick);
      });

      this.video.addEventListener("pause", () => {
        if (this.video && (this.video.currentTime >= (this.video.duration || TOTAL_DURATION) - 0.1)) {
          this.onPlaybackComplete();
        }
      });

      this.video.addEventListener("ended", () => {
        this.onPlaybackComplete();
      });

      this.video.addEventListener("timeupdate", () => {
        if (!this._rafId && !this.video.paused) {
          this._rafId = requestAnimationFrame(onTick);
        }
      });
    },

    updateDynamicPlaybackRate(curTime) {
      if (!this.video || this.video.paused) return;

      let targetRate = 1.0;

      // Layer 0 focus window
      if (curTime >= 0.5 && curTime <= 1.5) {
        targetRate = 0.38;
      } else if (curTime > 1.5 && curTime < 2.4) {
        targetRate = 1.25;
      }
      // Layer 1 focus window
      else if (curTime >= 2.4 && curTime <= 3.5) {
        targetRate = 0.38;
      } else if (curTime > 3.5 && curTime < 4.4) {
        targetRate = 1.25;
      }
      // Layer 2 focus window
      else if (curTime >= 4.4 && curTime <= 5.5) {
        targetRate = 0.38;
      } else if (curTime > 5.5 && curTime < 6.4) {
        targetRate = 1.25;
      }
      // Layer 3 focus window
      else if (curTime >= 6.4 && curTime <= 7.4) {
        targetRate = 0.38;
      } else if (curTime > 7.4) {
        targetRate = 1.0;
      }

      this.targetPlaybackRate = targetRate;
      this.currentPlaybackRate += (this.targetPlaybackRate - this.currentPlaybackRate) * 0.15;

      try {
        this.video.playbackRate = Math.max(0.25, Math.min(2.0, this.currentPlaybackRate));
      } catch (e) {}
    },

    /**
     * Reliable IntersectionObserver + scroll handler to auto-trigger playback
     * whenever the #anatomy section becomes visible in the viewport.
     */
    initVisibilityTrigger() {
      const anatomyEl = document.getElementById("anatomy");
      if (!anatomyEl) return;

      if (this._triggerIo) {
        this._triggerIo.disconnect();
      }

      const tryAutoPlay = () => {
        if (!anatomyEl || !this.video) return;
        const rect = anatomyEl.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight || 800;

        // When section enters the viewport (top <= 75% of viewport and bottom >= 25%)
        const inView = rect.top < vh * 0.75 && rect.bottom > vh * 0.20;

        if (inView) {
          if (!this._isPlaying && !this._hasPlayedInCurrentView) {
            this.startPlayback();
          }
        } else {
          // If completely out of view, reset so next entry plays again
          if (rect.bottom < 0 || rect.top > vh) {
            this._hasPlayedInCurrentView = false;
          }
        }
      };

      this._triggerIo = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
            if (!this._isPlaying && !this._hasPlayedInCurrentView) {
              this.startPlayback();
            }
          } else if (!entry.isIntersecting) {
            this._hasPlayedInCurrentView = false;
          }
        });
      }, {
        threshold: [0, 0.15, 0.3, 0.5, 0.75]
      });

      this._triggerIo.observe(anatomyEl);

      this._scrollHandler = tryAutoPlay;
      window.addEventListener("scroll", tryAutoPlay, { passive: true });

      // Immediate check in case page opened directly near anatomy
      setTimeout(tryAutoPlay, 120);
    },

    /**
     * Starts or restarts video playback from start.
     */
    startPlayback(forceRestart = false) {
      const section = document.getElementById("anatomy");
      if (!section || !this.video) return;

      if (prefersReducedMotion()) {
        this.showStaticEndState();
        return;
      }

      this._hasPlayedInCurrentView = true;
      this.hideFinaleOverlay();

      // Reset to beginning if at the end or forced
      const duration = this.video.duration || TOTAL_DURATION;
      if (forceRestart || this.video.currentTime >= duration - 0.2 || this.video.ended) {
        this.video.currentTime = 0;
      }

      this.currentPlaybackRate = 1.0;
      this.video.playbackRate = 1.0;

      try {
        const p = this.video.play();
        if (p !== undefined) {
          p.then(() => {
            this._isPlaying = true;
          }).catch((err) => {
            console.warn("Cable video autoplay note:", err.message);
          });
        }
      } catch (e) {
        console.warn("Cable video play error:", e);
      }
    },

    onPlaybackComplete() {
      this._isPlaying = false;
      this._hasPlayedInCurrentView = true;
      this.showFinaleOverlay();
    },

    showFinaleOverlay() {
      const overlay = document.getElementById("anatomy-finale-overlay");
      const video = document.getElementById("cable-video");
      const progressNav = document.getElementById("anatomy-progress-nav");

      if (video) {
        video.classList.add("is-blurred");
      }
      if (progressNav) {
        progressNav.style.opacity = "0";
      }
      if (overlay) {
        overlay.classList.add("is-visible");
      }
    },

    hideFinaleOverlay() {
      const overlay = document.getElementById("anatomy-finale-overlay");
      const video = document.getElementById("cable-video");
      const progressNav = document.getElementById("anatomy-progress-nav");

      if (video) {
        video.classList.remove("is-blurred");
      }
      if (progressNav) {
        progressNav.style.opacity = "1";
      }
      if (overlay) {
        overlay.classList.remove("is-visible");
      }
    },

    hideAllStoryBlocks() {
      for (let i = 0; i < 4; i++) {
        const el = document.getElementById(`story-block-${i}`);
        if (el) {
          el.style.opacity = "0";
          el.style.visibility = "hidden";
          el.style.pointerEvents = "none";
          el.style.transform = "translate3d(0, 14px, 0)";
        }
      }
    },

    updateHudAndLayers(progress) {
      const p = Math.max(0, Math.min(1, progress));

      let layerIdx = 0;
      if (p < 0.25) layerIdx = 0;
      else if (p < 0.50) layerIdx = 1;
      else if (p < 0.75) layerIdx = 2;
      else layerIdx = 3;

      this.activeLayerIndex = layerIdx;

      // Update vertical step indicators
      const indicators = document.querySelectorAll(".px-step-indicator");
      indicators.forEach((ind, i) => {
        if (i === layerIdx) {
          ind.style.background = "#2997ff";
          ind.style.height = "36px";
          ind.style.boxShadow = "0 0 12px rgba(41, 151, 255, 0.6)";
          ind.style.opacity = "1";
        } else {
          ind.style.background = "rgba(255, 255, 255, 0.25)";
          ind.style.height = "20px";
          ind.style.boxShadow = "none";
          ind.style.opacity = "0.35";
        }
      });

      // Update 4 floating HUD story blocks with smooth cross-fade
      const configs = [
        { id: "story-block-0", start: 0.02, inEnd: 0.08, outStart: 0.20, end: 0.25 },
        { id: "story-block-1", start: 0.25, inEnd: 0.30, outStart: 0.45, end: 0.50 },
        { id: "story-block-2", start: 0.50, inEnd: 0.55, outStart: 0.70, end: 0.75 },
        { id: "story-block-3", start: 0.75, inEnd: 0.80, outStart: 0.95, end: 0.99 }
      ];

      configs.forEach((cfg) => {
        const el = document.getElementById(cfg.id);
        if (!el) return;

        let opacity = 0;
        let yShift = 0;

        if (p >= cfg.start && p <= cfg.end) {
          if (p < cfg.inEnd) {
            const t = (p - cfg.start) / (cfg.inEnd - cfg.start);
            opacity = t;
            yShift = (1 - t) * 14;
          } else if (p > cfg.outStart) {
            const t = (cfg.end - p) / (cfg.end - cfg.outStart);
            opacity = Math.max(0, t);
            yShift = (1 - t) * -14;
          } else {
            opacity = 1;
            yShift = 0;
          }
        }

        if (opacity > 0.005) {
          el.style.visibility = "visible";
          el.style.opacity = String(opacity);
          el.style.pointerEvents = "auto";
          el.style.transform = `translate3d(0, ${yShift}px, 0)`;
        } else {
          el.style.opacity = "0";
          el.style.visibility = "hidden";
          el.style.pointerEvents = "none";
          el.style.transform = `translate3d(0, 14px, 0)`;
        }
      });
    },

    initStepIndicatorClicks() {
      const indicators = document.querySelectorAll(".px-step-indicator");
      indicators.forEach((ind) => {
        ind.addEventListener("click", (e) => {
          e.preventDefault();
          const step = parseInt(ind.getAttribute("data-step") || "0", 10);
          this.playToLayer(step);
        });
      });
    },

    initReplayButton() {
      const bindBtn = (id) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          this.startPlayback(true);
        });
      };

      bindBtn("anatomy-replay-btn");
      bindBtn("anatomy-finale-replay-btn");
    },

    playToLayer(targetIdx) {
      if (!this.video) return;

      this.hideFinaleOverlay();
      const targetTime = LAYER_TIMESTAMPS[targetIdx] ?? 0;
      this.video.currentTime = targetTime;
      this.currentPlaybackRate = 0.5;
      this.video.playbackRate = 0.5;

      try {
        const p = this.video.play();
        if (p !== undefined) {
          p.catch(() => {});
        }
      } catch (e) {}

      this.updateHudAndLayers(targetTime / (this.video.duration || TOTAL_DURATION));
    }
  };

  window.PX_CABLE_PLAYER = PX_CABLE_PLAYER;
})();
