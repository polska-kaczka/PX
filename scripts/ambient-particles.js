/**
 * PX KABEL — Apple Ambient Data Rain (Falling Light Particles)
 * Ultra-crisp Canvas 2D ambient light streaks for dark cards and background sections.
 */
(() => {
  const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (isReducedMotion) return;

  class AmbientParticleSystem {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.particles = [];
      this.particleCount = 55;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = 0;
      this.height = 0;
      this.isVisible = true;
      this.animationFrameId = null;

      this.init();
    }

    init() {
      this.resize();
      this.createParticles();
      this.setupObserver();
      this.start();

      // ResizeObserver for dynamic container resizes
      const parent = this.canvas.parentElement || this.canvas;
      if ("ResizeObserver" in window) {
        const ro = new ResizeObserver(() => {
          this.resize();
        });
        ro.observe(parent);
      }

      window.addEventListener("resize", () => this.resize(), { passive: true });

      // Secondary resize checks after layout stabilization
      setTimeout(() => this.resize(), 100);
      setTimeout(() => this.resize(), 500);
      setTimeout(() => this.resize(), 1500);
    }

    resize() {
      const parent = this.canvas.parentElement || this.canvas;
      const rect = parent.getBoundingClientRect();

      const newWidth = Math.round(rect.width || parent.offsetWidth || window.innerWidth);
      const newHeight = Math.round(rect.height || parent.offsetHeight || 380);

      if (newWidth <= 0 || newHeight <= 0) return;

      this.width = newWidth;
      this.height = newHeight;

      this.canvas.width = Math.round(this.width * this.dpr);
      this.canvas.height = Math.round(this.height * this.dpr);
      this.canvas.style.width = `${this.width}px`;
      this.canvas.style.height = `${this.height}px`;

      if (this.particles.length === 0) {
        this.createParticles();
      }
    }

    createParticles() {
      this.particles = [];
      for (let i = 0; i < this.particleCount; i++) {
        this.particles.push(this.spawnParticle(true));
      }
    }

    spawnParticle(initial = false) {
      const radius = 1.0 + Math.random() * 1.6; // 1.0px to 2.6px
      const speed = 0.4 + Math.random() * 0.8; // 0.4px to 1.2px per frame
      const length = 18 + Math.random() * 32; // 18px to 50px streak length
      const opacity = 0.25 + Math.random() * 0.45; // opacity 0.25 - 0.70
      const isCyan = Math.random() > 0.6; // 40% cyan glow, 60% pure white glow

      return {
        x: Math.random() * (this.width || 800),
        y: initial ? Math.random() * (this.height || 400) : -length - Math.random() * 40,
        radius,
        speed,
        length,
        opacity,
        isCyan
      };
    }

    setupObserver() {
      if (!("IntersectionObserver" in window)) {
        this.isVisible = true;
        this.start();
        return;
      }

      const target = this.canvas.closest(".px-quote-card-wrap") || this.canvas.parentElement || this.canvas;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.isVisible = true;
              this.start();
            } else {
              this.isVisible = false;
              this.stop();
            }
          });
        },
        { threshold: 0.02 }
      );

      observer.observe(target);
    }

    start() {
      if (!this.animationFrameId) {
        this.loop();
      }
    }

    stop() {
      if (this.animationFrameId) {
        cancelAnimationFrame(this.animationFrameId);
        this.animationFrameId = null;
      }
    }

    loop() {
      this.render();
      if (this.isVisible) {
        this.animationFrameId = requestAnimationFrame(() => this.loop());
      } else {
        this.animationFrameId = null;
      }
    }

    render() {
      if (!this.width || !this.height) return;

      // Reset transform and clear
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.ctx.clearRect(0, 0, this.width, this.height);

      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];

        // Update position
        p.y += p.speed;

        // Reset if fell below bottom
        if (p.y - p.length > this.height) {
          this.particles[i] = this.spawnParticle(false);
          continue;
        }

        // Draw vertical falling light streak (tail to head)
        const tailY = Math.max(0, p.y - p.length);
        const headY = p.y;

        const grad = this.ctx.createLinearGradient(p.x, tailY, p.x, headY);
        const colorBase = p.isCyan ? "41, 151, 255" : "255, 255, 255";

        grad.addColorStop(0, `rgba(${colorBase}, 0)`);
        grad.addColorStop(0.6, `rgba(${colorBase}, ${p.opacity * 0.4})`);
        grad.addColorStop(1, `rgba(${colorBase}, ${p.opacity})`);

        this.ctx.beginPath();
        this.ctx.moveTo(p.x, tailY);
        this.ctx.lineTo(p.x, headY);
        this.ctx.strokeStyle = grad;
        this.ctx.lineWidth = p.radius * 0.9;
        this.ctx.lineCap = "round";
        this.ctx.stroke();

        // Leading glowing light head point
        this.ctx.save();
        this.ctx.shadowBlur = 6;
        this.ctx.shadowColor = `rgba(${colorBase}, 0.8)`;
        this.ctx.beginPath();
        this.ctx.arc(p.x, headY, p.radius * 0.95, 0, Math.PI * 2);
        this.ctx.fillStyle = `rgba(${colorBase}, ${Math.min(p.opacity * 1.4, 0.95)})`;
        this.ctx.fill();
        this.ctx.restore();
      }
    }
  }

  function initAmbientParticles() {
    const canvases = document.querySelectorAll(
      "#ambient-quote-particles, #ambient-logistics-particles, #ambient-hero-particles, .px-ambient-canvas"
    );
    canvases.forEach((canvas) => {
      if (!canvas._ambientSystem) {
        canvas._ambientSystem = new AmbientParticleSystem(canvas);
      } else {
        canvas._ambientSystem.resize();
      }
    });
  }

  window.PX_AMBIENT_PARTICLES = {
    init: initAmbientParticles
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAmbientParticles);
  } else {
    setTimeout(initAmbientParticles, 50);
  }

  // Also re-init on window load to ensure full DOM and style readiness
  window.addEventListener("load", () => {
    setTimeout(initAmbientParticles, 100);
  });
})();
