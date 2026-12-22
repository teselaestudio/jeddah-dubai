// ============================================================================
// Mobile-First Map App + Proximity Engine + OpenStreetMap (NO API KEY!)
// ============================================================================

(function () {
  "use strict";

  const pageMode = document.body.dataset.page || "portal";
  const pageCity = document.body.dataset.cityPage || "all";

  const CITY_ITINERARY =
    pageMode === "city"
      ? ITINERARY.filter((day) => {
          if (pageCity === "jeddah") return day.city.includes("Jeddah");
          if (pageCity === "dubai") return day.city.includes("Dubái");
          return true;
        })
      : ITINERARY;

  const CITY_PLACES =
    pageMode === "city" ? PLACES.filter((p) => p.city === pageCity) : PLACES;

  const CITY_HOME =
    pageMode === "city" && typeof ACCOMMODATIONS !== "undefined"
      ? ACCOMMODATIONS[pageCity] || null
      : null;

  const PIN_NUMBER_BY_ID = {};
  CITY_PLACES.forEach((p, idx) => {
    PIN_NUMBER_BY_ID[p.id] = idx + 1;
  });

  const state = {
    category: "all",
    search: "",
    archArtOnly: false,
    favOnly: false,
    selectedPinId: null,
    // origin can be { type: 'home' | 'place' | 'gps', id?, name, lat, lng }
    origin: CITY_HOME
      ? {
          type: "home",
          id: CITY_HOME.id,
          name: CITY_HOME.shortName,
          lat: CITY_HOME.lat,
          lng: CITY_HOME.lng
        }
      : null,
    activeMobileTab: "map",
    activeDesktopTab: "places",
    activeDayId: CITY_ITINERARY[0] ? CITY_ITINERARY[0].id : null,
    favorites: loadJSON("jd_travel_favs", []),
    completedSlots: loadJSON("jd_travel_done", []),
    theme: localStorage.getItem("jd_travel_theme") || "light"
  };

  let map = null;
  let markersLayer = null;
  let homeMarker = null;
  let gpsMarker = null;
  const markersById = {};

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage quota issues
    }
  }

  // ---- Distance (Haversine) ----
  function distanceKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatDistance(km) {
    if (km < 1) {
      const meters = Math.max(50, Math.round((km * 1000) / 50) * 50);
      const walkMin = Math.max(1, Math.round((km * 1000) / 75));
      return `${meters} m · ~${walkMin} min a pie`;
    }
    const rounded = km.toFixed(1).replace(".", ",");
    if (km <= 2.2) {
      const walkMin = Math.round((km * 1000) / 75);
      return `${rounded} km · ~${walkMin} min a pie`;
    }
    if (km > 150) {
      return `${Math.round(km)} km`;
    }
    const driveMin = Math.max(6, Math.round(km * 1.9));
    return `${rounded} km · ~${driveMin} min coche`;
  }

  // ---- Theme ----
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("jd_travel_theme", theme);
    const icon = document.getElementById("theme-icon");
    if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#11100f" : "#f6f2eb");
  }

  // ---- Portal Threads ----
  function renderThreads() {
    const container = document.getElementById("threads-container");
    if (!container) return;
    container.innerHTML = ARCHITECTURAL_THREADS.map(
      (t) => `
      <article class="thread-card">
        <span class="thread-tag">${t.tag}</span>
        <h3>${t.title}</h3>
        <div class="thread-pair">
          <div>
            <strong>${t.leftTitle}</strong>
            <span>${t.leftSub}</span>
          </div>
          <span class="thread-arrow" aria-hidden="true">↔</span>
          <div>
            <strong>${t.rightTitle}</strong>
            <span>${t.rightSub}</span>
          </div>
        </div>
        <p>${t.description}</p>
      </article>
    `
    ).join("");
  }

  // ---- Filtering ----
  function getFilteredPlaces() {
    const q = state.search.trim().toLowerCase();
    return CITY_PLACES.filter((p) => {
      if (state.category !== "all" && p.category !== state.category) return false;
      if (state.archArtOnly && !p.archArtHighlight) return false;
      if (state.favOnly && !state.favorites.includes(p.id)) return false;
      if (q) {
        const haystack = [p.name, p.architect, p.neighborhood, p.summary, p.archNote]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }

  // ---- OpenStreetMap (Zero API Key) ----
  function initMap() {
    const mapEl = document.getElementById("travel-map");
    if (!mapEl || typeof L === "undefined") return;

    const initialCenter =
      pageCity === "jeddah" ? [21.555, 39.155] : [25.195, 55.265];

    map = L.map("travel-map", {
      zoomControl: false,
      tap: true
    }).setView(initialCenter, 11);

    // Standard OpenStreetMap tiles: 100% free, NO API key, tuned for minimal mobile data
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 18,
      keepBuffer: 1,
      updateWhenIdle: true,
      updateWhenZooming: false
    }).addTo(map);

    // Subtle zoom control on bottom-left (away from right-hand thumb FABs)
    L.control.zoom({ position: "bottomleft" }).addTo(map);

    markersLayer = L.layerGroup().addTo(map);
    renderHomeMarker();
    syncMapMarkers(true);

    // Tapping empty map closes preview card
    map.on("click", () => {
      closePreviewCard();
    });
  }

  function renderHomeMarker() {
    if (!map || !CITY_HOME) return;
    const isSelected = state.selectedPinId === CITY_HOME.id;
    const icon = L.divIcon({
      className: "home-pin-icon",
      html: `<div class="map-pin-home ${isSelected ? "selected" : ""}">🏠</div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 18]
    });

    if (homeMarker) {
      homeMarker.setIcon(icon);
    } else {
      homeMarker = L.marker([CITY_HOME.lat, CITY_HOME.lng], {
        icon,
        zIndexOffset: 1500
      }).addTo(map);

      homeMarker.on("click", (ev) => {
        L.DomEvent.stopPropagation(ev);
        selectHomeOnMap(false);
      });
    }
  }

  function selectHomeOnMap(flyTo) {
    if (!CITY_HOME) return;
    state.selectedPinId = CITY_HOME.id;
    state.origin = {
      type: "home",
      id: CITY_HOME.id,
      name: CITY_HOME.shortName,
      lat: CITY_HOME.lat,
      lng: CITY_HOME.lng
    };

    renderHomeMarker();
    syncMapMarkers(false);
    renderOriginBanner();
    renderHomePreviewCard();
    renderPlacesList();

    if (map && flyTo) {
      map.flyTo([CITY_HOME.lat, CITY_HOME.lng], 14, { duration: 0.75 });
    }
  }

  function renderHomePreviewCard() {
    if (!CITY_HOME) return;
    const card = document.getElementById("map-preview-card");
    const content = document.getElementById("map-preview-content");
    if (!card || !content) return;

    content.innerHTML = `
      <div class="preview-top">
        <span class="badge badge-home">🏠 TU ALOJAMIENTO</span>
        <span class="badge badge-cat">${CITY_HOME.dates}</span>
      </div>
      <div class="preview-title">${CITY_HOME.name}</div>
      <div class="preview-sub">📍 ${CITY_HOME.neighborhood}</div>
      <div class="preview-meta">${CITY_HOME.note}</div>
      <div class="preview-actions" style="grid-template-columns: 1fr 1fr">
        <a class="preview-btn primary" href="${CITY_HOME.mapsUrl}" target="_blank" rel="noopener noreferrer">Cómo volver (Maps) ↗</a>
        <button class="preview-btn" type="button" id="preview-see-near-btn">Ver sitios cercanos</button>
      </div>
    `;

    card.classList.remove("hidden");
    document.getElementById("preview-see-near-btn")?.addEventListener("click", () => {
      switchMobileTab("places");
    });
  }

  function createNumberedIcon(num, color, isSelected) {
    return L.divIcon({
      className: "custom-pin-icon",
      html: `<div class="map-pin-badge ${isSelected ? "selected" : ""}" style="background:${color}">${num}</div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });
  }

  function syncMapMarkers(shouldFitBounds) {
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();
    Object.keys(markersById).forEach((k) => delete markersById[k]);

    const visible = getFilteredPlaces();
    const coords = [];

    visible.forEach((p) => {
      const color = CATEGORY_COLORS[p.category] || "#b85d3b";
      const num = PIN_NUMBER_BY_ID[p.id];
      const isSelected = state.selectedPinId === p.id;

      const marker = L.marker([p.lat, p.lng], {
        icon: createNumberedIcon(num, color, isSelected),
        zIndexOffset: isSelected ? 1000 : p.archArtHighlight ? 200 : 0
      }).addTo(markersLayer);

      marker.on("click", (ev) => {
        L.DomEvent.stopPropagation(ev);
        selectPinOnMap(p.id, false);
      });

      markersById[p.id] = marker;
      coords.push([p.lat, p.lng]);
    });

    if (shouldFitBounds && coords.length > 0) {
      fitAllMarkers(coords);
    }
  }

  function fitAllMarkers(coordsOverride) {
    if (!map) return;
    const coords = coordsOverride
      ? [...coordsOverride]
      : getFilteredPlaces().map((p) => [p.lat, p.lng]);
    if (CITY_HOME) coords.push([CITY_HOME.lat, CITY_HOME.lng]);
    if (coords.length === 0) return;
    if (coords.length === 1) {
      map.flyTo(coords[0], 14, { duration: 0.7 });
    } else {
      map.fitBounds(coords, {
        paddingTopLeft: [24, 68],
        paddingBottomRight: [24, 32],
        maxZoom: 14
      });
    }
  }

  function selectPinOnMap(id, flyTo) {
    const p = CITY_PLACES.find((item) => item.id === id);
    if (!p) return;

    state.selectedPinId = id;
    if (!state.origin || state.origin.type !== "gps") {
      state.origin = {
        type: "place",
        id: p.id,
        name: p.name,
        lat: p.lat,
        lng: p.lng
      };
    }

    renderHomeMarker();
    syncMapMarkers(false);
    renderOriginBanner();
    renderPreviewCard(p);
    renderPlacesList();

    if (map && flyTo) {
      map.flyTo([p.lat, p.lng], 14, { duration: 0.75 });
    }
  }

  function renderPreviewCard(p) {
    const card = document.getElementById("map-preview-card");
    const content = document.getElementById("map-preview-content");
    if (!card || !content) return;

    const num = PIN_NUMBER_BY_ID[p.id];
    const color = CATEGORY_COLORS[p.category] || "#b85d3b";
    const isFav = state.favorites.includes(p.id);

    let distText = "";
    if (state.origin && !(state.origin.type === "place" && state.origin.id === p.id)) {
      const km = distanceKm(state.origin.lat, state.origin.lng, p.lat, p.lng);
      distText = `<span class="distance-pill ${km <= 2.2 ? "near" : ""}">${formatDistance(km)}</span>`;
    }

    content.innerHTML = `
      <div class="preview-top">
        <span class="badge" style="background:${color}; color:#fff">#${num}</span>
        <span class="badge badge-cat">${CATEGORY_LABELS[p.category]}</span>
        ${distText}
      </div>
      <div class="preview-title">${p.name}</div>
      <div class="preview-sub">${p.architect} · ${p.neighborhood}</div>
      <div class="preview-meta">🕒 ${p.bestTime}</div>
      <div class="preview-actions">
        <a class="preview-btn primary" href="${p.mapsUrl}" target="_blank" rel="noopener noreferrer">Cómo llegar ↗</a>
        <button class="preview-btn" type="button" data-detail-id="${p.id}">Ver ficha</button>
        <button class="preview-btn ${isFav ? "fav-on" : ""}" type="button" data-fav-id="${p.id}" aria-label="Favorito">${isFav ? "★" : "☆"}</button>
      </div>
    `;

    card.classList.remove("hidden");
  }

  function closePreviewCard() {
    document.getElementById("map-preview-card")?.classList.add("hidden");
    state.selectedPinId = null;
    renderHomeMarker();
    syncMapMarkers(false);
  }

  function renderOriginBanner() {
    const banner = document.getElementById("origin-banner");
    const text = document.getElementById("origin-banner-text");
    const hint = document.getElementById("proximity-hint");
    if (!banner || !text) return;

    if (state.origin) {
      const label =
        state.origin.type === "gps"
          ? "📍 Distancias desde tu GPS"
          : state.origin.type === "home"
            ? `🏠 Distancias desde ${state.origin.name}`
            : `Distancias desde: ${state.origin.name}`;
      text.textContent = label;
      banner.classList.remove("hidden");
      if (hint) hint.textContent = `Ordenado por cercanía · ${label}`;
    } else {
      banner.classList.add("hidden");
      if (hint) hint.textContent = "Toca 🏠 tu alojamiento, un pin o 📍 GPS para ordenar por cercanía.";
    }
  }

  // ---- GPS Geolocation ----
  function activateGPS() {
    const btn = document.getElementById("gps-btn");
    if (!navigator.geolocation) {
      alert("Tu navegador no soporta geolocalización.");
      return;
    }
    if (btn) btn.textContent = "⏳";

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (btn) {
          btn.textContent = "📍";
          btn.classList.add("active");
        }
        const { latitude, longitude } = pos.coords;
        state.origin = {
          type: "gps",
          name: "Tu ubicación",
          lat: latitude,
          lng: longitude
        };

        if (map) {
          if (gpsMarker) map.removeLayer(gpsMarker);
          gpsMarker = L.marker([latitude, longitude], {
            icon: L.divIcon({
              className: "gps-dot-icon",
              html: '<div class="gps-dot"></div>',
              iconSize: [18, 18],
              iconAnchor: [9, 9]
            }),
            zIndexOffset: 2000
          }).addTo(map);

          // Fly to user only if they are reasonably near the city (< 150 km)
          const cityCenter = pageCity === "jeddah" ? [21.555, 39.155] : [25.195, 55.265];
          if (distanceKm(latitude, longitude, cityCenter[0], cityCenter[1]) < 150) {
            map.flyTo([latitude, longitude], 14, { duration: 0.9 });
          }
        }

        renderOriginBanner();
        renderPlacesList();
      },
      () => {
        if (btn) btn.textContent = "📍";
        alert(
          "No se pudo obtener tu ubicación GPS (en móvil requiere permiso de ubicación y conexión HTTPS como GitHub Pages)."
        );
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  // ---- Places & Proximity List ----
  function renderPlacesList() {
    const listEl = document.getElementById("places-list");
    const countEl = document.getElementById("results-count");
    const tabCountEl = document.getElementById("places-tab-count");
    const resetBtn = document.getElementById("reset-filters");
    if (!listEl) return;

    let list = getFilteredPlaces();
    const hasFilters =
      state.category !== "all" ||
      state.search.trim() !== "" ||
      state.archArtOnly ||
      state.favOnly;

    if (resetBtn) resetBtn.classList.toggle("hidden", !hasFilters);
    if (countEl) countEl.textContent = `${list.length} de ${CITY_PLACES.length} sitios`;
    if (tabCountEl) tabCountEl.textContent = String(list.length);

    if (state.origin) {
      list = [...list].sort((a, b) => {
        if (state.origin.type === "place") {
          if (a.id === state.origin.id) return -1;
          if (b.id === state.origin.id) return 1;
        }
        return (
          distanceKm(state.origin.lat, state.origin.lng, a.lat, a.lng) -
          distanceKm(state.origin.lat, state.origin.lng, b.lat, b.lng)
        );
      });
    }

    if (list.length === 0) {
      listEl.innerHTML = `<div class="practical-card" style="text-align:center">No hay lugares con estos filtros.</div>`;
      return;
    }

    listEl.innerHTML = list
      .map((p) => {
        const num = PIN_NUMBER_BY_ID[p.id];
        const color = CATEGORY_COLORS[p.category] || "#b85d3b";
        const isFav = state.favorites.includes(p.id);
        const isOrigin =
          state.origin && state.origin.type === "place" && state.origin.id === p.id;

        let distHtml = "";
        if (state.origin) {
          if (isOrigin) {
            distHtml = `<span class="distance-pill origin">Origen</span>`;
          } else {
            const km = distanceKm(state.origin.lat, state.origin.lng, p.lat, p.lng);
            distHtml = `<span class="distance-pill ${km <= 2.2 ? "near" : ""}">${formatDistance(km)}</span>`;
          }
        }

        return `
        <article class="place-card ${p.archArtHighlight ? "is-signature" : ""} ${isOrigin ? "is-origin" : ""}">
          <div class="card-top">
            <div class="card-badges">
              <span class="badge" style="background:${color}; color:#fff">#${num}</span>
              <span class="badge badge-cat">${CATEGORY_LABELS[p.category]}</span>
              ${distHtml}
            </div>
            <button class="fav-btn ${isFav ? "active" : ""}" type="button" data-fav-id="${p.id}" aria-label="Favorito">
              ${isFav ? "★" : "☆"}
            </button>
          </div>
          <h3 class="card-title">${p.name}</h3>
          <div class="card-architect">${p.architect} · ${p.year}</div>
          <p class="card-desc">${p.summary}</p>
          ${p.warning ? `<div class="card-warning-box">${p.warning}</div>` : ""}
          <div class="card-meta">
            <span>📍 ${p.neighborhood}</span>
            <span>🕒 ${p.bestTime}</span>
          </div>
          <div class="card-actions">
            <button class="card-btn primary" type="button" data-map-id="${p.id}">Ver en mapa</button>
            <button class="card-btn" type="button" data-detail-id="${p.id}">Ficha</button>
            <a class="card-btn" href="${p.mapsUrl}" target="_blank" rel="noopener noreferrer">Maps ↗</a>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function updateFavCount() {
    const el = document.getElementById("fav-count");
    if (!el) return;
    const count = CITY_PLACES.filter((p) => state.favorites.includes(p.id)).length;
    el.textContent = String(count);
  }

  function toggleFavorite(id) {
    const idx = state.favorites.indexOf(id);
    if (idx === -1) state.favorites.push(id);
    else state.favorites.splice(idx, 1);
    saveJSON("jd_travel_favs", state.favorites);
    updateFavCount();
    renderPlacesList();
    syncMapMarkers(false);
    if (state.selectedPinId === id) {
      const p = CITY_PLACES.find((item) => item.id === id);
      if (p) renderPreviewCard(p);
    }
  }

  // ---- Modal ----
  function openPlaceModal(id) {
    const p = PLACES.find((item) => item.id === id);
    if (!p) return;
    const modal = document.getElementById("place-modal");
    const body = document.getElementById("modal-body");
    if (!modal || !body) return;

    const num = PIN_NUMBER_BY_ID[p.id];
    const color = CATEGORY_COLORS[p.category] || "#b85d3b";

    body.innerHTML = `
      <div class="card-badges" style="margin-bottom:0.65rem">
        ${num ? `<span class="badge" style="background:${color}; color:#fff">#${num} EN MAPA</span>` : ""}
        <span class="badge badge-cat">${CATEGORY_LABELS[p.category]}</span>
      </div>
      <h2 id="modal-title" style="font-size:1.75rem">${p.name}</h2>
      <p class="card-architect" style="margin:0.35rem 0 0.75rem">${p.architect} · ${p.year}</p>
      <p style="margin:0; font-size:0.92rem">${p.summary}</p>
      ${p.warning ? `<div class="card-warning-box" style="margin-top:0.85rem">${p.warning}</div>` : ""}
      <div class="modal-arch-note">
        <strong>Claves de arquitectura &amp; arte:</strong><br />
        ${p.archNote}
      </div>
      <div class="modal-detail-list">
        <div><strong>Barrio / Zona</strong>${p.neighborhood}</div>
        <div><strong>Mejor hora</strong>${p.bestTime}</div>
        <div><strong>Precio orientativo</strong>${p.price}</div>
        <div><strong>Consejo práctico</strong>${p.tip}</div>
      </div>
      <div style="display:flex; gap:0.55rem; flex-wrap:wrap; margin-top:1rem">
        <a class="btn btn-primary" style="flex:1" href="${p.mapsUrl}" target="_blank" rel="noopener noreferrer">Abrir en Google Maps ↗</a>
        <button class="btn btn-secondary" type="button" id="modal-locate-btn">Ver en mapa</button>
      </div>
    `;

    modal.classList.remove("hidden");

    document.getElementById("modal-locate-btn")?.addEventListener("click", () => {
      closePlaceModal();
      switchMobileTab("map");
      selectPinOnMap(p.id, true);
    });
  }

  function closePlaceModal() {
    document.getElementById("place-modal")?.classList.add("hidden");
  }

  // ---- Mobile & Desktop Tab Switching ----
  function switchMobileTab(tabName) {
    state.activeMobileTab = tabName;
    document.querySelectorAll(".bnav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mobileTab === tabName);
    });
    document.querySelectorAll(".app-view").forEach((view) => {
      view.classList.toggle("active", view.id === `view-${tabName}`);
    });
    if (tabName === "map" && map) {
      setTimeout(() => map.invalidateSize(), 60);
    }
    if (tabName !== "map") {
      switchDesktopTab(tabName);
    }
  }

  function switchDesktopTab(tabName) {
    state.activeDesktopTab = tabName;
    document.querySelectorAll(".panel-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".panel-view").forEach((view) => {
      view.classList.toggle("active-desktop", view.id === `view-${tabName}`);
    });
  }

  // ---- Itinerary ----
  function renderItineraryTabs() {
    const tabsEl = document.getElementById("day-tabs");
    if (!tabsEl || CITY_ITINERARY.length === 0) return;

    tabsEl.innerHTML = CITY_ITINERARY.map(
      (d) => `
      <button
        class="day-tab ${d.id === state.activeDayId ? "active" : ""}"
        type="button"
        role="tab"
        aria-selected="${d.id === state.activeDayId}"
        data-day-id="${d.id}"
      >
        <span class="dt-date">${d.date}</span>
        <span class="dt-city">${d.weekday}</span>
      </button>
    `
    ).join("");
  }

  function renderItineraryDetail() {
    const detailEl = document.getElementById("day-detail");
    if (!detailEl || CITY_ITINERARY.length === 0) return;

    const day = CITY_ITINERARY.find((d) => d.id === state.activeDayId) || CITY_ITINERARY[0];

    detailEl.innerHTML = `
      <div class="day-header">
        <span class="mono-label">${day.date} · ${day.weekday}</span>
        <h3>${day.title}</h3>
        <span class="day-theme-pill">${day.theme}</span>
      </div>
      <div class="day-slots">
        ${day.slots
          .map((slot) => {
            const done = state.completedSlots.includes(slot.id);
            return `
            <label class="slot-item ${done ? "done" : ""}">
              <input class="slot-check" type="checkbox" data-slot-id="${slot.id}" ${done ? "checked" : ""} />
              <div class="slot-body">
                <span class="slot-time">${slot.time}</span>
                <div class="slot-title">${slot.title}</div>
                <p class="slot-desc">${slot.desc}</p>
              </div>
            </label>
          `;
          })
          .join("")}
      </div>
    `;

    const citySlotIds = CITY_ITINERARY.flatMap((d) => d.slots.map((s) => s.id));
    const total = citySlotIds.length;
    const done = citySlotIds.filter((id) => state.completedSlots.includes(id)).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    const label = document.getElementById("itinerary-progress-label");
    const fill = document.getElementById("itinerary-progress-fill");
    if (label) label.textContent = `${done} / ${total} (${pct}%)`;
    if (fill) fill.style.width = `${pct}%`;
  }

  function toggleSlotDone(slotId) {
    const idx = state.completedSlots.indexOf(slotId);
    if (idx === -1) state.completedSlots.push(slotId);
    else state.completedSlots.splice(idx, 1);
    saveJSON("jd_travel_done", state.completedSlots);
    renderItineraryDetail();
  }

  function renderNyeSpots() {
    const grid = document.getElementById("nye-spots-grid");
    if (!grid) return;
    grid.innerHTML = NYE_SPOTS.map(
      (s) => `
      <article class="nye-card">
        <span class="nye-price">${s.price}</span>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
      </article>
    `
    ).join("");
  }

  function refreshAll(fitMap) {
    renderPlacesList();
    syncMapMarkers(fitMap);
  }

  // ---- Offline PWA & Low-Data Tile Precacher ----
  function registerOfflineSupport() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // Ignore if opened via file://
      });
    }

    const updateOnlineStatus = () => {
      const pill = document.getElementById("offline-pill");
      if (pill) pill.classList.toggle("hidden", navigator.onLine);
    };
    window.addEventListener("online", updateOnlineStatus);
    window.addEventListener("offline", updateOnlineStatus);
    updateOnlineStatus();
  }

  function latLngToTile(lat, lng, zoom) {
    const n = Math.pow(2, zoom);
    const x = Math.floor(((lng + 180) / 360) * n);
    const latRad = (lat * Math.PI) / 180;
    const y = Math.floor(
      ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n
    );
    return { x, y };
  }

  async function downloadCityTilesOffline() {
    const btn = document.getElementById("cache-map-btn");
    const status = document.getElementById("cache-map-status");
    if (!("caches" in window)) {
      if (status) status.textContent = "Tu navegador no soporta caché offline (requiere HTTPS).";
      return;
    }

    const points = [...CITY_PLACES];
    if (CITY_HOME) points.push(CITY_HOME);

    // Collect compact set of tiles covering every pin at zooms 11, 12, 13 (~60–90 tiles, ~1.5–2 MB)
    const urls = new Set();
    [11, 12, 13].forEach((z) => {
      points.forEach((p) => {
        const { x, y } = latLngToTile(p.lat, p.lng, z);
        for (let dx = -1; dx <= 1; dx++) {
          for (let dy = -1; dy <= 1; dy++) {
            if (z === 13 && (dx !== 0 || dy !== 0)) continue;
            urls.add(`https://tile.openstreetmap.org/${z}/${x + dx}/${y + dy}.png`);
          }
        }
      });
    });

    const list = Array.from(urls);
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Guardando mapa en el móvil...";
    }

    const cache = await caches.open("jd-travel-tiles-v1");
    let done = 0;

    // Fetch gently in small batches of 4 so OSM servers are respected
    for (let i = 0; i < list.length; i += 4) {
      const batch = list.slice(i, i + 4);
      await Promise.all(
        batch.map(async (url) => {
          try {
            const existing = await cache.match(url);
            if (!existing) {
              const res = await fetch(url);
              if (res && (res.ok || res.type === "opaque")) {
                await cache.put(url, res);
              }
            }
          } catch {
            // ignore individual tile failures
          } finally {
            done++;
          }
        })
      );
      if (status) {
        status.textContent = `Guardando mapa offline: ${done} / ${list.length} bloques...`;
      }
    }

    if (btn) {
      btn.disabled = false;
      btn.textContent = "✓ Mapa guardado para usar sin internet";
    }
    if (status) {
      status.textContent = `¡Listo! ${list.length} bloques de mapa guardados en tu teléfono (0 datos al consultarlos).`;
    }
  }

  // ---- Events ----
  function bindEvents() {
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    if (pageMode !== "city") return;

    document.getElementById("cache-map-btn")?.addEventListener("click", downloadCityTilesOffline);

    // Mobile bottom nav
    document.querySelectorAll(".bnav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchMobileTab(btn.dataset.mobileTab));
    });

    // Desktop right panel tabs
    document.querySelectorAll(".panel-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchDesktopTab(btn.dataset.tab));
    });

    // Map floating controls
    document.getElementById("home-btn")?.addEventListener("click", () => selectHomeOnMap(true));
    document.getElementById("fit-all-btn")?.addEventListener("click", () => fitAllMarkers());
    document.getElementById("gps-btn")?.addEventListener("click", activateGPS);
    document.getElementById("preview-close-btn")?.addEventListener("click", closePreviewCard);

    document.getElementById("clear-origin-btn")?.addEventListener("click", () => {
      state.origin = null;
      if (gpsMarker && map) {
        map.removeLayer(gpsMarker);
        gpsMarker = null;
      }
      document.getElementById("gps-btn")?.classList.remove("active");
      renderOriginBanner();
      renderPlacesList();
    });

    // Category chips
    document.querySelectorAll(".cat-chip[data-category]").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.category = chip.dataset.category;
        document
          .querySelectorAll(".cat-chip[data-category]")
          .forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        closePreviewCard();
        refreshAll(true);
      });
    });

    // Special toggle chips on map bar
    document.getElementById("chip-arch-art")?.addEventListener("click", (e) => {
      state.archArtOnly = !state.archArtOnly;
      e.currentTarget.classList.toggle("active", state.archArtOnly);
      refreshAll(true);
    });

    document.getElementById("chip-favs")?.addEventListener("click", (e) => {
      state.favOnly = !state.favOnly;
      e.currentTarget.classList.toggle("active", state.favOnly);
      refreshAll(true);
    });

    // Search
    document.getElementById("search-input")?.addEventListener("input", (e) => {
      state.search = e.target.value;
      refreshAll(false);
    });

    // Reset filters
    document.getElementById("reset-filters")?.addEventListener("click", () => {
      state.category = "all";
      state.search = "";
      state.archArtOnly = false;
      state.favOnly = false;
      const searchEl = document.getElementById("search-input");
      if (searchEl) searchEl.value = "";
      document
        .querySelectorAll(".cat-chip[data-category]")
        .forEach((c) => c.classList.toggle("active", c.dataset.category === "all"));
      document.getElementById("chip-arch-art")?.classList.remove("active");
      document.getElementById("chip-favs")?.classList.remove("active");
      refreshAll(true);
    });

    // Delegated clicks for cards & preview card
    document.addEventListener("click", (e) => {
      const favBtn = e.target.closest("[data-fav-id]");
      if (favBtn) {
        toggleFavorite(favBtn.dataset.favId);
        return;
      }
      const detailBtn = e.target.closest("[data-detail-id]");
      if (detailBtn) {
        openPlaceModal(detailBtn.dataset.detailId);
        return;
      }
      const mapBtn = e.target.closest("[data-map-id]");
      if (mapBtn) {
        switchMobileTab("map");
        setTimeout(() => selectPinOnMap(mapBtn.dataset.mapId, true), 80);
      }
    });

    // Itinerary
    document.getElementById("day-tabs")?.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-day-id]");
      if (!tab) return;
      state.activeDayId = tab.dataset.dayId;
      renderItineraryTabs();
      renderItineraryDetail();
    });

    document.getElementById("day-detail")?.addEventListener("change", (e) => {
      const cb = e.target.closest("[data-slot-id]");
      if (!cb) return;
      toggleSlotDone(cb.dataset.slotId);
    });

    // Modal
    document.getElementById("modal-close")?.addEventListener("click", closePlaceModal);
    document.getElementById("place-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "place-modal") closePlaceModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closePlaceModal();
    });
  }

  // ---- Init ----
  document.addEventListener("DOMContentLoaded", () => {
    registerOfflineSupport();
    applyTheme(state.theme);

    if (pageMode === "portal") {
      renderThreads();
    } else {
      updateFavCount();
      initMap();
      renderOriginBanner();
      renderPlacesList();
      renderItineraryTabs();
      renderItineraryDetail();
      renderNyeSpots();
    }

    bindEvents();
  });
})();
