/**
 * PX KABEL — B2B Engineering Voltage Drop & Cable Sizing Calculator Engine
 * High-precision engineering tool for Solar PV strings, LV 400V, LV 230V, and MV 15/20kV.
 */
(() => {
  const STANDARD_SECTIONS_CU = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300, 400, 500, 630];
  const STANDARD_SECTIONS_AL = [16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300, 400, 500, 630];

  const GAMMA_CU = 48.0; // m / (Ohm * mm^2) at operating temperature ~70°C (conservative standard)
  const GAMMA_AL = 29.5; // m / (Ohm * mm^2) at operating temperature ~70°C

  const SYSTEM_CONFIGS = {
    dc_pv: {
      name: "DC 1.5 kV (Solar PV)",
      power: { min: 1, max: 250, default: 25, step: 1, label: "Moc robocza P" },
      distance: { min: 10, max: 1500, default: 120, step: 5, label: "Długość trasy L" },
      material: "cu",
      maxDropPercent: 1.0
    },
    ac_400: {
      name: "AC 400V (3-fazowe)",
      power: { min: 1, max: 500, default: 45, step: 1, label: "Moc obciążenia P" },
      distance: { min: 10, max: 1500, default: 100, step: 5, label: "Długość trasy L" },
      material: "cu",
      maxDropPercent: 1.5
    },
    ac_230: {
      name: "AC 230V (1-fazowe)",
      power: { min: 0.5, max: 30, default: 7.4, step: 0.1, label: "Moc pobierana P" },
      distance: { min: 5, max: 500, default: 45, step: 1, label: "Długość trasy L" },
      material: "cu",
      maxDropPercent: 2.0
    },
    mv_20: {
      name: "SN 15 / 20 kV",
      power: { min: 100, max: 10000, default: 2500, step: 50, label: "Moc generowana / pobierana" },
      distance: { min: 50, max: 5000, default: 680, step: 10, label: "Długość trasy L" },
      material: "al",
      maxDropPercent: 1.5
    }
  };

  const PX_CALCULATOR = {
    state: {
      system: "dc_pv",
      power: 25,
      distance: 120,
      material: "cu",
      maxDropPercent: 1.0,
      cosPhi: 0.95
    },

    init() {
      this.bindInputs();
      this.syncUI();
      this.calculate();
    },

    updateSliderFill(slider) {
      if (!slider) return;
      const min = parseFloat(slider.min) || 0;
      const max = parseFloat(slider.max) || 100;
      const val = parseFloat(slider.value) || min;
      const p = Math.min(1, Math.max(0, (val - min) / (max - min)));
      const pct = p * 100;
      // 18px thumb -> thumb center offset from edge is 9px at 0%, 50% at 50%, calc(100% - 9px) at 100%
      const offsetPx = (0.5 - p) * 18;
      const posStr = `calc(${pct.toFixed(2)}% + ${offsetPx.toFixed(2)}px)`;

      slider.style.setProperty("--slider-fill", posStr);
      slider.style.setProperty("--slider-pct", `${pct.toFixed(2)}%`);

      const wrap = slider.closest(".px-calc-slider-wrap");
      if (wrap) {
        const fill = wrap.querySelector(".px-calc-slider-fill");
        const thumb = wrap.querySelector(".px-calc-slider-thumb");
        if (fill) fill.style.width = posStr;
        if (thumb) thumb.style.left = posStr;
      }
    },

    bindInputs() {
      const container = document.getElementById("px-calculator-container");
      if (!container) return;

      // System select / tabs
      const systemBtns = container.querySelectorAll("[data-calc-system]");
      systemBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          const sys = btn.getAttribute("data-calc-system");
          if (!sys || !SYSTEM_CONFIGS[sys]) return;

          const cfg = SYSTEM_CONFIGS[sys];
          this.state.system = sys;

          // User priority: preserve current slider values if already within new range, or adapt smoothly
          const curPower = this.state.power;
          const curDist = this.state.distance;
          this.state.power = Math.min(cfg.power.max, Math.max(cfg.power.min, curPower));
          this.state.distance = Math.min(cfg.distance.max, Math.max(cfg.distance.min, curDist));

          this.state.material = cfg.material;
          this.state.maxDropPercent = cfg.maxDropPercent;

          this.syncUI();
          this.calculate();
        });
      });

      // Material toggle
      const matBtns = container.querySelectorAll("[data-calc-mat]");
      matBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          this.state.material = btn.getAttribute("data-calc-mat") || "cu";
          this.syncMaterialButtons();
          this.calculate();
        });
      });

      // Allowed drop buttons
      const dropBtns = container.querySelectorAll("[data-calc-drop]");
      dropBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          this.state.maxDropPercent = parseFloat(btn.getAttribute("data-calc-drop") || "1.0");
          this.syncDropButtons();
          this.calculate();
        });
      });

      // Power input & slider
      const powerInput = document.getElementById("calc-power-input");
      const powerRange = document.getElementById("calc-power-range");
      if (powerInput && powerRange) {
        const onPowerInputChanged = () => {
          const cfg = SYSTEM_CONFIGS[this.state.system] || SYSTEM_CONFIGS.dc_pv;
          const min = cfg.power.min;
          const max = cfg.power.max;
          let val = parseFloat(powerInput.value);
          if (isNaN(val)) val = min;
          val = Math.max(0.1, val);
          this.state.power = val;
          const clampedVal = Math.min(max, Math.max(min, val));
          powerRange.value = String(clampedVal);
          this.updateSliderFill(powerRange);
          this.calculate();
        };

        const onPowerRangeChanged = () => {
          const val = parseFloat(powerRange.value);
          this.state.power = val;
          powerInput.value = String(val);
          this.updateSliderFill(powerRange);
          this.calculate();
        };

        powerInput.addEventListener("input", onPowerInputChanged);
        powerInput.addEventListener("change", onPowerInputChanged);
        powerRange.addEventListener("input", onPowerRangeChanged);
        powerRange.addEventListener("change", onPowerRangeChanged);
      }

      // Distance input & slider
      const distInput = document.getElementById("calc-dist-input");
      const distRange = document.getElementById("calc-dist-range");
      if (distInput && distRange) {
        const onDistInputChanged = () => {
          const cfg = SYSTEM_CONFIGS[this.state.system] || SYSTEM_CONFIGS.dc_pv;
          const min = cfg.distance.min;
          const max = cfg.distance.max;
          let val = parseFloat(distInput.value);
          if (isNaN(val)) val = min;
          val = Math.max(1, val);
          this.state.distance = val;
          const clampedVal = Math.min(max, Math.max(min, val));
          distRange.value = String(clampedVal);
          this.updateSliderFill(distRange);
          this.calculate();
        };

        const onDistRangeChanged = () => {
          const val = parseFloat(distRange.value);
          this.state.distance = val;
          distInput.value = String(val);
          this.updateSliderFill(distRange);
          this.calculate();
        };

        distInput.addEventListener("input", onDistInputChanged);
        distInput.addEventListener("change", onDistInputChanged);
        distRange.addEventListener("input", onDistRangeChanged);
        distRange.addEventListener("change", onDistRangeChanged);
      }

      // CTA: Add to RFQ
      const ctaBtn = document.getElementById("calc-add-to-rfq-btn");
      if (ctaBtn) {
        ctaBtn.addEventListener("click", (e) => {
          e.preventDefault();
          this.injectIntoRFQForm();
        });
      }
    },

    syncMaterialButtons() {
      const container = document.getElementById("px-calculator-container");
      if (!container) return;
      const matBtns = container.querySelectorAll("[data-calc-mat]");
      matBtns.forEach((b) => {
        if (b.getAttribute("data-calc-mat") === this.state.material) {
          b.classList.add("is-active");
        } else {
          b.classList.remove("is-active");
        }
      });
    },

    syncDropButtons() {
      const container = document.getElementById("px-calculator-container");
      if (!container) return;
      const dropBtns = container.querySelectorAll("[data-calc-drop]");
      dropBtns.forEach((b) => {
        const val = parseFloat(b.getAttribute("data-calc-drop") || "0");
        if (Math.abs(val - this.state.maxDropPercent) < 0.05) {
          b.classList.add("is-active");
        } else {
          b.classList.remove("is-active");
        }
      });
    },

    syncUI() {
      const container = document.getElementById("px-calculator-container");
      if (!container) return;

      const cfg = SYSTEM_CONFIGS[this.state.system] || SYSTEM_CONFIGS.dc_pv;

      // Sync system active button
      const systemBtns = container.querySelectorAll("[data-calc-system]");
      systemBtns.forEach((b) => {
        if (b.getAttribute("data-calc-system") === this.state.system) {
          b.classList.add("is-active");
        } else {
          b.classList.remove("is-active");
        }
      });

      // Sync material and drop buttons
      this.syncMaterialButtons();
      this.syncDropButtons();

      // Sync power inputs and sliders with configured ranges (both JS properties and DOM attributes)
      const powerInput = document.getElementById("calc-power-input");
      const powerRange = document.getElementById("calc-power-range");
      const powerLabel = document.getElementById("calc-power-label");

      if (powerLabel) powerLabel.textContent = cfg.power.label;
      if (powerRange) {
        powerRange.min = String(cfg.power.min);
        powerRange.max = String(cfg.power.max);
        powerRange.step = String(cfg.power.step);
        powerRange.setAttribute("min", String(cfg.power.min));
        powerRange.setAttribute("max", String(cfg.power.max));
        powerRange.setAttribute("step", String(cfg.power.step));
        powerRange.value = String(this.state.power);
        powerRange.setAttribute("value", String(this.state.power));
        this.updateSliderFill(powerRange);
      }
      if (powerInput) {
        powerInput.min = String(cfg.power.min);
        powerInput.max = String(cfg.power.max);
        powerInput.step = String(cfg.power.step);
        powerInput.setAttribute("min", String(cfg.power.min));
        powerInput.setAttribute("max", String(cfg.power.max));
        powerInput.setAttribute("step", String(cfg.power.step));
        powerInput.value = String(this.state.power);
      }

      // Sync distance inputs and sliders with configured ranges
      const distInput = document.getElementById("calc-dist-input");
      const distRange = document.getElementById("calc-dist-range");
      const distLabel = document.getElementById("calc-dist-label");

      if (distLabel) distLabel.textContent = cfg.distance.label;
      if (distRange) {
        distRange.min = String(cfg.distance.min);
        distRange.max = String(cfg.distance.max);
        distRange.step = String(cfg.distance.step);
        distRange.setAttribute("min", String(cfg.distance.min));
        distRange.setAttribute("max", String(cfg.distance.max));
        distRange.setAttribute("step", String(cfg.distance.step));
        distRange.value = String(this.state.distance);
        distRange.setAttribute("value", String(this.state.distance));
        this.updateSliderFill(distRange);
      }
      if (distInput) {
        distInput.min = String(cfg.distance.min);
        distInput.max = String(cfg.distance.max);
        distInput.step = String(cfg.distance.step);
        distInput.setAttribute("min", String(cfg.distance.min));
        distInput.setAttribute("max", String(cfg.distance.max));
        distInput.setAttribute("step", String(cfg.distance.step));
        distInput.value = String(this.state.distance);
      }
    },

    calculate() {
      const { system, power, distance, material, maxDropPercent, cosPhi } = this.state;
      const gamma = material === "al" ? GAMMA_AL : GAMMA_CU;
      const sections = material === "al" ? STANDARD_SECTIONS_AL : STANDARD_SECTIONS_CU;

      let voltage = 1500; // V
      let current = 0;    // A
      let sMin = 0;       // mm^2

      if (system === "dc_pv") {
        voltage = 1500;
        current = (power * 1000) / voltage;
        const maxDeltaU = (maxDropPercent / 100) * voltage;
        sMin = (2 * distance * current) / (gamma * maxDeltaU);
      } else if (system === "ac_400") {
        voltage = 400;
        current = (power * 1000) / (Math.sqrt(3) * voltage * cosPhi);
        const maxDeltaU = (maxDropPercent / 100) * voltage;
        sMin = (Math.sqrt(3) * distance * current * cosPhi) / (gamma * maxDeltaU);
      } else if (system === "ac_230") {
        voltage = 230;
        current = (power * 1000) / (voltage * cosPhi);
        const maxDeltaU = (maxDropPercent / 100) * voltage;
        sMin = (2 * distance * current * cosPhi) / (gamma * maxDeltaU);
      } else if (system === "mv_20") {
        voltage = 20000;
        current = (power * 1000) / (Math.sqrt(3) * voltage * cosPhi);
        const maxDeltaU = (maxDropPercent / 100) * voltage;
        sMin = (Math.sqrt(3) * distance * current * cosPhi) / (gamma * maxDeltaU);
      }

      // Pick next standard section
      let chosenSection = sections[sections.length - 1];
      for (const s of sections) {
        if (s >= sMin) {
          chosenSection = s;
          break;
        }
      }

      // Calculate actual voltage drop with chosen section
      let actualDeltaU = 0;
      let powerLoss = 0; // W

      if (system === "dc_pv") {
        actualDeltaU = (2 * distance * current) / (gamma * chosenSection);
        powerLoss = 2 * Math.pow(current, 2) * (distance / (gamma * chosenSection));
      } else if (system === "ac_400" || system === "mv_20") {
        actualDeltaU = (Math.sqrt(3) * distance * current * cosPhi) / (gamma * chosenSection);
        powerLoss = 3 * Math.pow(current, 2) * (distance / (gamma * chosenSection));
      } else if (system === "ac_230") {
        actualDeltaU = (2 * distance * current * cosPhi) / (gamma * chosenSection);
        powerLoss = 2 * Math.pow(current, 2) * (distance / (gamma * chosenSection));
      }

      const actualDropPercent = (actualDeltaU / voltage) * 100;
      const powerLossKW = powerLoss / 1000;

      // Recommended product details
      let cableName = "";
      let cableNorm = "";
      let cableCode = "";

      if (system === "dc_pv") {
        cableName = `Kabel Solarny H1Z2Z2-K 1x${chosenSection} mm² (1.5 kV DC)`;
        cableNorm = "PN-EN 50618 · TÜV Rheinland · CPR Cca";
        cableCode = `H1Z2Z2-K-1X${chosenSection}`;
      } else if (system === "ac_400") {
        if (material === "cu") {
          cableName = `Kabel Ziemny YKY / SWA 4x${chosenSection} mm² (0.6/1 kV)`;
          cableNorm = "PN-HD 603 S1 / BS 5467 · Miedź Cu-OFC";
          cableCode = `YKY-4X${chosenSection}`;
        } else {
          cableName = `Kabel Ziemny Aluminiowy YAKY / NAYY 4x${chosenSection} mm² (0.6/1 kV)`;
          cableNorm = "PN-HD 603 S1 · Żyły Aluminiowe";
          cableCode = `YAKY-4X${chosenSection}`;
        }
      } else if (system === "ac_230") {
        cableName = `Przewód Zasilający YKY 3x${chosenSection} mm² (450/750 V)`;
        cableNorm = "PN-HD 603 · Miedź Elektrolityczna";
        cableCode = `YKY-3X${chosenSection}`;
      } else if (system === "mv_20") {
        cableName = `Kabel Średniego Napięcia XRUHAKXS 1x${chosenSection} mm² (12/20 kV)`;
        cableNorm = "IEC 60502-2 / PN-HD 620 S2 · Atest OSD/PSE";
        cableCode = `XRUHAKXS-1X${chosenSection}`;
      }

      this.updateResultsDOM({
        chosenSection,
        sMin,
        actualDeltaU,
        actualDropPercent,
        powerLossKW,
        current,
        cableName,
        cableNorm,
        cableCode,
        system,
        distance,
        power
      });
    },

    updateResultsDOM(res) {
      const elSection = document.getElementById("calc-res-section");
      const elDropV = document.getElementById("calc-res-drop-v");
      const elDropPct = document.getElementById("calc-res-drop-pct");
      const elLoss = document.getElementById("calc-res-loss");
      const elCurrent = document.getElementById("calc-res-current");
      const elCableName = document.getElementById("calc-res-cable-name");
      const elCableNorm = document.getElementById("calc-res-cable-norm");

      // Retriggers the CSS entrance keyframe on a value that already
      // finished its first reveal, so every recalculation reads as live
      // rather than a silent text swap.
      const pulse = (el) => {
        if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        el.classList.remove("px-value-pulse");
        void el.offsetWidth;
        el.classList.add("px-value-pulse");
      };

      if (elSection) { elSection.textContent = `${res.chosenSection} mm²`; pulse(elSection); }
      if (elDropV) elDropV.textContent = `${res.actualDeltaU.toFixed(2)} V`;
      if (elDropPct) {
        elDropPct.textContent = `${res.actualDropPercent.toFixed(2)}%`;
        if (res.actualDropPercent <= this.state.maxDropPercent) {
          elDropPct.style.color = "#30d158"; // Apple green
        } else {
          elDropPct.style.color = "#ff9f0a"; // Amber
        }
        pulse(elDropPct);
      }
      if (elLoss) { elLoss.textContent = res.powerLossKW < 1 ? `${(res.powerLossKW * 1000).toFixed(0)} W` : `${res.powerLossKW.toFixed(2)} kW`; pulse(elLoss); }
      if (elCurrent) { elCurrent.textContent = `${res.current.toFixed(1)} A`; pulse(elCurrent); }
      if (elCableName) elCableName.textContent = res.cableName;
      if (elCableNorm) elCableNorm.textContent = res.cableNorm;

      this.lastResult = res;
    },

    injectIntoRFQForm() {
      if (!this.lastResult) return;
      const res = this.lastResult;

      const messageInput = document.getElementById("contact-message");
      if (messageInput) {
        const text = `Dzień dobry,\nProszę o przygotowanie wyceny i potwierdzenie dostępności magazynowej dla kabla wyliczonego w kalkulatorze inżynieryjnym:\n\n` +
          `• Rekomendowany produkt: ${res.cableName}\n` +
          `• Przekrój żyły: ${res.chosenSection} mm² (min. obliczeniowy: ${res.sMin.toFixed(2)} mm²)\n` +
          `• Długość trasy kablowej: ${res.distance} m\n` +
          `• Moc instalacji: ${res.power} kW (${res.current.toFixed(1)} A)\n` +
          `• Rzeczywisty spadek napięcia: ${res.actualDeltaU.toFixed(2)} V (${res.actualDropPercent.toFixed(2)}% przy dopuszczalnym ${this.state.maxDropPercent}%)\n` +
          `• Strata mocy na przesyle: ${res.powerLossKW.toFixed(2)} kW\n\n` +
          `Miejsce dostawy: plac budowy w Polsce. Proszę o uwzględnienie bębnów i transportu DDP.`;

        messageInput.value = text;
      }

      // Smooth scroll to RFQ form
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => {
          if (messageInput) {
            messageInput.focus();
            messageInput.style.transition = "box-shadow 0.3s ease, border-color 0.3s ease";
            messageInput.style.borderColor = "#2997ff";
            messageInput.style.boxShadow = "0 0 20px rgba(41, 151, 255, 0.4)";
            setTimeout(() => {
              messageInput.style.boxShadow = "none";
            }, 1800);
          }
        }, 500);
      }
    }
  };

  window.PX_CALCULATOR = PX_CALCULATOR;
})();
