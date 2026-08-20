/**
 * PX KABEL — Apple Maps Pro / Hardware UI Logistics Dispatch Terminal
 * Minimalist dark_nolabels cartography, smooth Bezier route curves, and integrated HUD Dock.
 */
(() => {
  const HUBS = [
    {
      id: "cottbus",
      name: "Hub Logistyczny Cottbus",
      country: "DE / PL",
      coords: [51.7563, 14.3329],
      zoom: 6.8,
      badge: "GŁÓWNY HUB DYSTRYBUCJI",
      sla: "SLA: 24h na inwestycję",
      metric: "58 500 m² · 35 km do granicy PL · 1 500+ pozycji",
      desc: "Centralny magazyn wysokiego składowania z bezpośrednią wysyłką towaru w 24h na inwestycje w Polsce (korytarz A15 / A18).",
      isPrimary: true
    },
    {
      id: "poland",
      name: "Cała Polska (DDP)",
      country: "Krajowa Sieć Dostaw",
      coords: [52.2297, 21.0122],
      zoom: 6.2,
      badge: "KRAJOWA SIEĆ DDP",
      sla: "Dostawa 24h",
      metric: "Warszawa, Poznań, Wrocław, Śląsk, Gdańsk",
      desc: "Dostawy bezpośrednio do miejsca realizacji inwestycji. Auta z windą rozładunkową oraz transporty całopojazdowe FTL / LTL.",
      bend: -0.16
    },
    {
      id: "uk",
      name: "Magazyn Centralny UK March",
      country: "Wielka Brytania (HQ)",
      coords: [52.5513, 0.0886],
      zoom: 6.6,
      badge: "HQ PRODUKCJA",
      sla: "Transfer 48h",
      metric: "Centrala grupy · Główny bufor produkcyjny",
      desc: "Zakłady produkcyjne i magazyn centralny grupy PX Kabel. Regularny transfer wahadłowy do hubu Cottbus w 48 godzin.",
      bend: 0.22
    },
    {
      id: "cee",
      name: "Kraje CEE / UE",
      country: "Europa Środkowo-Wschodnia",
      coords: [50.0755, 14.4378],
      zoom: 6.6,
      badge: "REGION CEE",
      sla: "Dostawa 24-48h",
      metric: "Czechy, Słowacja, Kraje Bałtyckie",
      desc: "Zintegrowana sieć dystrybucyjna obsługująca farmy fotowoltaiczne i duże projekty infrastrukturalne w Europie Środkowej.",
      bend: -0.2
    }
  ];

  let mapInstance = null;
  let markers = {};
  let routeLines = [];

  /**
   * Calculates the exact optical center of the visible map area
   * (accounting for the right-side glass dock so markers land dead-center in the open map view)
   */
  function getVisibleMapCenter(latLng, zoom) {
    if (!mapInstance) return latLng;

    const mapContainer = mapInstance.getContainer();
    const dock = document.querySelector(".px-terminal-dock");
    const isDesktop = window.innerWidth > 900;

    const width = mapContainer.offsetWidth || 1000;
    const height = mapContainer.offsetHeight || 580;

    // On desktop, the dock covers the right ~400px of the container
    let dockWidth = 0;
    if (isDesktop && dock) {
      dockWidth = dock.offsetWidth || 400;
    }

    // Optical center of the visible viewport (between left edge and dock left edge)
    const visibleCenterX = (width - dockWidth) / 2;
    const visibleCenterY = height / 2;

    // Center of the Leaflet container
    const containerCenterX = width / 2;
    const containerCenterY = height / 2;

    // Pixel offset from container center to optical center
    const offsetX = visibleCenterX - containerCenterX;
    const offsetY = visibleCenterY - containerCenterY;

    // Project target LatLng to pixel coordinate at given zoom
    const markerPoint = mapInstance.project(latLng, zoom);

    // Offset the center point so marker lands directly at visibleCenterX, visibleCenterY
    const targetCenterPoint = L.point(
      markerPoint.x - offsetX,
      markerPoint.y - offsetY
    );

    return mapInstance.unproject(targetCenterPoint, zoom);
  }

  /**
   * Generates a mathematically smooth quadratic Bezier curve between two geographic coordinates
   */
  function generateBezierCurve(start, end, bend = 0.2, numPoints = 48) {
    const midLat = (start[0] + end[0]) / 2;
    const midLng = (start[1] + end[1]) / 2;
    
    // Perpendicular offset vector to create a natural aerodynamic arc
    const dLat = end[0] - start[0];
    const dLng = end[1] - start[1];
    const ctrlLat = midLat - dLng * bend;
    const ctrlLng = midLng + dLat * bend;

    const points = [];
    for (let i = 0; i <= numPoints; i++) {
      const t = i / numPoints;
      const lat = (1 - t) * (1 - t) * start[0] + 2 * (1 - t) * t * ctrlLat + t * t * end[0];
      const lng = (1 - t) * (1 - t) * start[1] + 2 * (1 - t) * t * ctrlLng + t * t * end[1];
      points.push([lat, lng]);
    }
    return points;
  }

  function initMap() {
    const mapEl = document.getElementById("px-logistics-map");
    if (!mapEl || mapInstance || typeof L === "undefined") return;

    // Initial center on Cottbus with optical offset
    const primaryHub = HUBS[0];
    const initialZoom = primaryHub.zoom;

    // Initialize Leaflet map with Apple Pro hardware dark settings
    mapInstance = L.map("px-logistics-map", {
      center: primaryHub.coords,
      zoom: initialZoom,
      zoomControl: false,
      // OpenStreetMap (ODbL) and CARTO both require visible attribution for these
      // tiles — the control stays on and is styled down in CSS instead of removed.
      attributionControl: true,
      // Never swallow page scroll. Zooming needs a deliberate Ctrl/⌘ + wheel,
      // so a visitor scrolling past the section is not trapped inside the map.
      scrollWheelZoom: false,
      touchZoom: true,
      fadeAnimation: true,
      zoomAnimation: true
    });

    // CartoDB Dark Matter No-Labels Tile Layer (Hardware Minimalist Cartography)
    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/dark_nolabels/{z}/{x}/{y}{r}.png", {
      subdomains: "abcd",
      maxZoom: 19,
      opacity: 0.95,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
    }).addTo(mapInstance);

    // Ctrl/⌘ + wheel zooms; a plain wheel keeps scrolling the page.
    mapInstance.getContainer().addEventListener("wheel", (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        mapInstance.scrollWheelZoom.enable();
      } else {
        mapInstance.scrollWheelZoom.disable();
      }
    }, { passive: false });

    // Render smooth curved Bezier routes from Cottbus
    const cottbusCoords = HUBS[0].coords;
    HUBS.slice(1).forEach((hub) => {
      const curvePoints = generateBezierCurve(cottbusCoords, hub.coords, hub.bend || 0.18, 48);

      // Outer glow line
      L.polyline(curvePoints, {
        color: "rgba(41, 151, 255, 0.22)",
        weight: 6,
        lineCap: "round",
        lineJoin: "round"
      }).addTo(mapInstance);

      // Primary gradient flow line
      const routePoly = L.polyline(curvePoints, {
        color: "rgba(41, 151, 255, 0.8)",
        weight: 2.5,
        dashArray: "8, 12",
        className: "px-map-bezier-flow",
        lineCap: "round"
      }).addTo(mapInstance);

      routeLines.push(routePoly);
    });

    // Custom pulsing Apple Hardware Beacons (Zero floating popup bubbles)
    HUBS.forEach((hub) => {
      const isCottbus = hub.id === "cottbus";
      const iconHtml = `
        <div class="px-beacon-pin ${isCottbus ? "is-primary-beacon is-beacon-active" : ""}" data-beacon-id="${hub.id}">
          <div class="px-beacon-halo"></div>
          <div class="px-beacon-core">
            <span class="px-beacon-dot"></span>
          </div>
          <span class="px-beacon-label">${hub.name}</span>
        </div>
      `;

      const customIcon = L.divIcon({
        className: "px-map-beacon-container",
        html: iconHtml,
        iconSize: [40, 40],
        iconAnchor: [20, 20]
      });

      const marker = L.marker(hub.coords, { icon: customIcon }).addTo(mapInstance);

      // Clicking marker transmits data directly to the right dock
      marker.on("click", () => {
        selectHub(hub.id, true);
      });

      markers[hub.id] = marker;
    });

    // Bind right-side dock hub selector buttons
    bindHubButtons();

    // Invalidate size & set initial optical center
    setTimeout(() => {
      if (mapInstance) {
        mapInstance.invalidateSize();
        selectHub("cottbus", false);
      }
    }, 200);

    window.addEventListener("resize", () => {
      if (mapInstance) {
        mapInstance.invalidateSize();
      }
    }, { passive: true });

    // GSAP / IntersectionObserver Scroll Entrance Animation
    initEntranceAnimation();
  }

  function bindHubButtons() {
    const buttons = document.querySelectorAll("[data-hub-target]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = btn.getAttribute("data-hub-target");
        selectHub(targetId, true);
      });
    });
  }

  function selectHub(hubId, shouldFly = true) {
    // Synchronize active states on right dock buttons
    const buttons = document.querySelectorAll("[data-hub-target]");
    buttons.forEach((btn) => {
      const isMatch = btn.getAttribute("data-hub-target") === hubId;
      if (isMatch) {
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
      } else {
        btn.classList.remove("is-active");
        btn.setAttribute("aria-selected", "false");
      }
    });

    // Synchronize beacon highlight on the map
    document.querySelectorAll(".px-beacon-pin").forEach((pin) => {
      if (pin.getAttribute("data-beacon-id") === hubId) {
        pin.classList.add("is-beacon-active");
      } else {
        pin.classList.remove("is-beacon-active");
      }
    });

    if (!mapInstance) return;

    mapInstance.invalidateSize();

    if (hubId === "overview") {
      const bounds = L.latLngBounds(HUBS.map((h) => h.coords));
      const dock = document.querySelector(".px-terminal-dock");
      const isDesktop = window.innerWidth > 900;
      const dockWidth = isDesktop && dock ? (dock.offsetWidth || 400) : 0;

      if (shouldFly) {
        mapInstance.fitBounds(bounds, {
          paddingTopLeft: [60, 40],
          paddingBottomRight: [dockWidth + 40, 40],
          maxZoom: 5.5,
          animate: true,
          duration: 1.2,
          easeLinearity: 0.22
        });
      }
      return;
    }

    const hub = HUBS.find((h) => h.id === hubId);
    if (!hub) return;

    // Calculate optical center so marker lands dead-center in the open map area
    const opticalCenter = getVisibleMapCenter(hub.coords, hub.zoom);

    if (shouldFly) {
      mapInstance.flyTo(opticalCenter, hub.zoom, {
        animate: true,
        duration: 1.2,
        easeLinearity: 0.22
      });
    } else {
      mapInstance.setView(opticalCenter, hub.zoom);
    }
  }

  function initEntranceAnimation() {
    const terminal = document.querySelector(".px-logistics-terminal");
    if (!terminal) return;

    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo(
        terminal,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#logistics",
            start: "top 80%",
            once: true,
            onEnter: () => {
              if (mapInstance) {
                mapInstance.invalidateSize();
                selectHub("cottbus", false);
              }
            }
          }
        }
      );
    }
  }

  window.PX_LOGISTICS_MAP = {
    init: initMap,
    selectHub: selectHub,
    bindHubButtons: bindHubButtons
  };

  // Auto-init
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMap);
  } else {
    setTimeout(initMap, 100);
  }
})();
