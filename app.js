/* ==========================================================================
   Campus Eye — Interactive Application Logic
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEYS = {
    theme: "campus_eye_theme",
    starred: "campus_eye_starred_spaces",
    reports: "campus_eye_custom_reports",
    confirmed: "campus_eye_confirmed_reports",
    rsvps: "campus_eye_event_rsvps",
  };

  // --- Campus Data ---
  const ZONES = [
    {
      id: "main-library",
      name: "Main Library",
      shortName: "Library",
      category: "study",
      x: 398,
      y: 96,
      occupancy: 42,
      capacity: 380,
      noise: "Quiet",
      hours: "Open until 2:00 AM",
      summary: "Floor 3 Silent Wing and Floor 2 collaboration pods have plenty of open outlets.",
    },
    {
      id: "student-union",
      name: "Student Union",
      shortName: "Student Union",
      category: "dining",
      x: 175,
      y: 126,
      occupancy: 81,
      capacity: 450,
      noise: "Lively",
      hours: "Open until 11:30 PM",
      summary: "Atrium pop-up cocoa bar is active. Dining court wait times averaging 6 minutes.",
    },
    {
      id: "engineering-quad",
      name: "Engineering Quad",
      shortName: "Eng. Quad",
      category: "study",
      x: 635,
      y: 134,
      occupancy: 64,
      capacity: 220,
      noise: "Moderate",
      hours: "24/7 Keycard Access",
      summary: "Maker Lab workstations 65% occupied. Outdoor seating tables clear and sunny.",
    },
    {
      id: "science-center",
      name: "Science Center",
      shortName: "Science Ctr",
      category: "study",
      x: 553,
      y: 234,
      occupancy: 53,
      capacity: 190,
      noise: "Quiet",
      hours: "Open until 10:00 PM",
      summary: "Atrium study benches open. Note: East Wing Elevator B undergoing routine check.",
    },
    {
      id: "west-transit",
      name: "West Transit Hub",
      shortName: "West Hub",
      category: "transit",
      x: 147,
      y: 344,
      occupancy: 58,
      capacity: 120,
      noise: "Moderate",
      hours: "Shuttles every 6 min",
      summary: "West Loop Shuttle arriving in 3 min. Bike locker bays 72% available.",
    },
    {
      id: "north-residence",
      name: "North Residence Halls",
      shortName: "North Halls",
      category: "dining",
      x: 244,
      y: 232,
      occupancy: 47,
      capacity: 300,
      noise: "Moderate",
      hours: "Market open until 1:00 AM",
      summary: "Late-night market restocked. Safe Walk pickup beacon #14 active at main arch.",
    },
    {
      id: "rec-wellness",
      name: "Rec & Wellness Center",
      shortName: "Rec Center",
      category: "wellness",
      x: 638,
      y: 350,
      occupancy: 76,
      capacity: 260,
      noise: "Lively",
      hours: "Open until 11:00 PM",
      summary: "Weight floor busy; lap pool lanes 2 & 4 open with zero wait.",
    },
    {
      id: "botanical-courtyard",
      name: "Botanical Courtyard",
      shortName: "Courtyard",
      category: "wellness",
      x: 398,
      y: 390,
      occupancy: 28,
      capacity: 140,
      noise: "Quiet",
      hours: "Lit pathways 24/7",
      summary: "Peaceful outdoor reading benches with strong campus Wi-Fi coverage.",
    },
  ];

  const SPACES = [
    {
      id: "lib-3f",
      name: "Library Floor 3 — Silent Wing",
      zone: "Main Library",
      occupancy: 38,
      capacity: 120,
      noise: "Silent",
      tags: ["Power at every seat", "High-speed Wi-Fi"],
    },
    {
      id: "union-atrium",
      name: "Student Union Atrium",
      zone: "Student Union",
      occupancy: 84,
      capacity: 240,
      noise: "Lively",
      tags: ["Coffee bar", "Group tables"],
    },
    {
      id: "eng-maker",
      name: "Engineering Design Studio",
      zone: "Engineering Quad",
      occupancy: 62,
      capacity: 80,
      noise: "Moderate",
      tags: ["Dual monitors", "3D printers"],
    },
    {
      id: "sci-glass",
      name: "Science Atrium Mezzanine",
      zone: "Science Center",
      occupancy: 41,
      capacity: 95,
      noise: "Quiet",
      tags: ["Natural light", "Whiteboards"],
    },
    {
      id: "rec-gym",
      name: "Rec Center — Strength & Cardio",
      zone: "Rec & Wellness Center",
      occupancy: 79,
      capacity: 150,
      noise: "Lively",
      tags: ["3 squat racks free", "Locker rooms"],
    },
    {
      id: "courtyard-pavilion",
      name: "Botanical Glass Pavilion",
      zone: "Botanical Courtyard",
      occupancy: 24,
      capacity: 60,
      noise: "Quiet",
      tags: ["Heated benches", "Solo booths"],
    },
  ];

  const DEFAULT_REPORTS = [
    {
      id: "rep-1",
      category: "Spaces",
      location: "Main Library",
      title: "Floor 3 Silent Wing has 70+ open desks right now",
      details: "Both north and south reading rooms are unusually calm with open window outlets.",
      author: "Maya K. • Senior",
      timeAgo: "4m ago",
      confirmations: 19,
    },
    {
      id: "rep-2",
      category: "Transit",
      location: "West Transit Hub",
      title: "West Loop Express running 3 min ahead of schedule",
      details: "Bus #204 just pulled into Bay B heading toward Student Union and North Halls.",
      author: "Devon R. • Grad",
      timeAgo: "9m ago",
      confirmations: 14,
    },
    {
      id: "rep-3",
      category: "Events",
      location: "Student Union",
      title: "Free hot chocolate & study snacks in the Atrium",
      details: "Student Activities Board set up near the south staircase until 6:30 PM.",
      author: "Priya S. • Sophomore",
      timeAgo: "16m ago",
      confirmations: 32,
    },
    {
      id: "rep-4",
      category: "Safety",
      location: "Science Center",
      title: "East Wing Elevator B closed for scheduled check",
      details: "Use West Wing elevators or central stairs. Facilities sign estimates reopening by 7 PM.",
      author: "Campus Ops",
      timeAgo: "27m ago",
      confirmations: 11,
    },
    {
      id: "rep-5",
      category: "Lost & Found",
      location: "Engineering Quad",
      title: "Found: Matte navy insulated bottle near bench #4",
      details: "Left it with the Engineering Building front security desk for safekeeping.",
      author: "Liam T. • Junior",
      timeAgo: "41m ago",
      confirmations: 6,
    },
    {
      id: "rep-6",
      category: "Spaces",
      location: "Rec & Wellness Center",
      title: "Lap pool lanes 2 and 4 are completely open",
      details: "Weight floor is crowded right now, but aquatics deck is quiet.",
      author: "Elena M. • Junior",
      timeAgo: "52m ago",
      confirmations: 8,
    },
  ];

  const EVENTS = [
    {
      id: "evt-1",
      time: "4:30 PM – 6:30 PM",
      category: "Social",
      title: "Winter Warm-Up Cocoa Pop-Up",
      location: "Student Union Atrium",
      interested: 84,
    },
    {
      id: "evt-2",
      time: "5:30 PM – 7:00 PM",
      category: "Tech & Design",
      title: "Civic Data & Smart Campus Demo Night",
      location: "Engineering Quad • Room 204",
      interested: 51,
    },
    {
      id: "evt-3",
      time: "7:00 PM – 8:15 PM",
      category: "Wellness",
      title: "Candlelight Acoustic Reset & Stretching",
      location: "Botanical Glass Pavilion",
      interested: 67,
    },
    {
      id: "evt-4",
      time: "8:00 PM – 11:00 PM",
      category: "Academics",
      title: "Finals Prep Peer Tutoring & Coffee Bar",
      location: "Main Library • Floor 2 Pods",
      interested: 112,
    },
  ];

  // --- State ---
  const state = {
    selectedZoneId: ZONES[0].id,
    mapFilter: "all",
    panelTab: "pulse",
    feedFilter: "all",
    feedSearch: "",
    spacesSort: "quietest",
    starredOnly: false,
    starredIds: loadJson(STORAGE_KEYS.starred, ["lib-3f", "courtyard-pavilion"]),
    customReports: loadJson(STORAGE_KEYS.reports, []),
    confirmedIds: loadJson(STORAGE_KEYS.confirmed, []),
    rsvpIds: loadJson(STORAGE_KEYS.rsvps, []),
  };

  // --- Utilities ---
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getLevelMeta(pct) {
    if (pct < 45) return { key: "quiet", label: "Quiet", color: "#10b981" };
    if (pct <= 75) return { key: "moderate", label: "Moderate", color: "#f59e0b" };
    return { key: "busy", label: "Busy", color: "#e11d48" };
  }

  function getAllReports() {
    return [...state.customReports, ...DEFAULT_REPORTS];
  }

  function showToast(message) {
    const container = document.getElementById("toast-container");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3400);
  }

  // --- Theme & Chrome ---
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", initial);

    document.getElementById("theme-toggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(STORAGE_KEYS.theme, next);
      showToast(`Switched to ${next} mode`);
    });
  }

  function initChrome() {
    const tickerDismiss = document.getElementById("dismiss-ticker");
    tickerDismiss.addEventListener("click", () => {
      document.querySelector(".status-ticker").classList.add("hidden");
    });

    const menuBtn = document.getElementById("mobile-menu-btn");
    const nav = document.getElementById("main-nav");
    menuBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.getElementById("hero-safewalk-btn").addEventListener("click", () => {
      document.getElementById("safety-section").scrollIntoView({ behavior: "smooth" });
    });
  }

  // --- Hero Live Operations Panel ---
  function renderHeroPanel() {
    const body = document.getElementById("hero-panel-body");
    if (state.panelTab === "pulse") {
      const topZones = [ZONES[0], ZONES[1], ZONES[2], ZONES[7]];
      body.innerHTML = topZones
        .map((z) => {
          const lvl = getLevelMeta(z.occupancy);
          return `
            <div class="radar-row">
              <div class="radar-row-top">
                <span class="radar-row-title">${escapeHtml(z.name)}</span>
                <span class="radar-row-meta">${z.occupancy}% • ${lvl.label}</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill fill-${lvl.key}" style="width:${z.occupancy}%"></div>
              </div>
            </div>
          `;
        })
        .join("");
    } else if (state.panelTab === "shuttles") {
      const shuttles = [
        { route: "West Loop Express", stop: "Student Union Bay A", eta: "3 min", load: 48 },
        { route: "North-South Circulator", stop: "Main Library Arch", eta: "6 min", load: 34 },
        { route: "Science & Med Link", stop: "Science Center East", eta: "9 min", load: 67 },
        { route: "Evening Safe Ride Van", stop: "All Campus Zones", eta: "On Call", load: 22 },
      ];
      body.innerHTML = shuttles
        .map((s) => {
          const lvl = getLevelMeta(s.load);
          return `
            <div class="radar-row">
              <div class="radar-row-top">
                <span class="radar-row-title">${escapeHtml(s.route)}</span>
                <span class="radar-row-meta">${escapeHtml(s.eta)}</span>
              </div>
              <div class="radar-row-top">
                <span class="muted-text">${escapeHtml(s.stop)}</span>
                <span class="radar-row-meta">${s.load}% full</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill fill-${lvl.key}" style="width:${s.load}%"></div>
              </div>
            </div>
          `;
        })
        .join("");
    } else {
      const conditions = [
        { label: "Campus Microclimate", value: "54°F • Clear Breeze", pct: 75, cls: "quiet" },
        { label: "Pathway Lighting Grid", value: "100% Active (214 lamps)", pct: 100, cls: "quiet" },
        { label: "Campus Wi-Fi Throughput", value: "98.6% Nominal", pct: 98, cls: "quiet" },
        { label: "EV & Bike Dock Capacity", value: "44 Docks Open", pct: 62, cls: "moderate" },
      ];
      body.innerHTML = conditions
        .map(
          (c) => `
          <div class="radar-row">
            <div class="radar-row-top">
              <span class="radar-row-title">${escapeHtml(c.label)}</span>
              <span class="radar-row-meta">${escapeHtml(c.value)}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill fill-${c.cls}" style="width:${c.pct}%"></div>
            </div>
          </div>
        `
        )
        .join("");
    }
  }

  function initHeroPanel() {
    document.querySelectorAll(".panel-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".panel-tab").forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        state.panelTab = tab.dataset.panelTab;
        renderHeroPanel();
      });
    });

    document.getElementById("refresh-pulse-btn").addEventListener("click", () => {
      ZONES.forEach((z) => {
        const delta = Math.floor(Math.random() * 7) - 3;
        z.occupancy = Math.max(15, Math.min(95, z.occupancy + delta));
      });
      SPACES.forEach((s) => {
        const delta = Math.floor(Math.random() * 7) - 3;
        s.occupancy = Math.max(12, Math.min(95, s.occupancy + delta));
      });
      const now = new Date();
      document.getElementById("last-updated-time").textContent = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      updateHeadlineMetrics();
      renderHeroPanel();
      renderMapPins();
      renderZoneInspector();
      renderSpaces();
      showToast("Telemetry synced with campus sensors");
    });

    renderHeroPanel();
  }

  function updateHeadlineMetrics() {
    const openSeats = SPACES.reduce((sum, s) => {
      const free = Math.max(0, Math.round(s.capacity * (1 - s.occupancy / 100)));
      return sum + free;
    }, 0);
    document.getElementById("metric-open-seats").textContent = String(openSeats);
    document.getElementById("metric-active-reports").textContent = String(getAllReports().length);
  }

  // --- Interactive Map & Zone Inspector ---
  function renderMapPins() {
    const layer = document.getElementById("map-pins-layer");
    const visibleZones = ZONES.filter(
      (z) => state.mapFilter === "all" || z.category === state.mapFilter
    );

    layer.innerHTML = visibleZones
      .map((z) => {
        const lvl = getLevelMeta(z.occupancy);
        const isSelected = z.id === state.selectedZoneId;
        return `
          <g class="map-pin ${isSelected ? "selected" : ""}" data-zone-id="${z.id}" tabindex="0" role="button" aria-label="${escapeHtml(z.name)}: ${z.occupancy}% occupied">
            <circle cx="${z.x}" cy="${z.y}" r="22" class="map-pin-ring" stroke="${lvl.color}" />
            <circle cx="${z.x}" cy="${z.y}" r="13" fill="${lvl.color}" fill-opacity="0.22" />
            <circle cx="${z.x}" cy="${z.y}" r="7.5" fill="${lvl.color}" stroke="#ffffff" stroke-width="2" />
            <text x="${z.x}" y="${z.y + 24}" text-anchor="middle" class="map-pin-label">${escapeHtml(z.shortName)} (${z.occupancy}%)</text>
          </g>
        `;
      })
      .join("");

    layer.querySelectorAll(".map-pin").forEach((pin) => {
      const select = () => {
        state.selectedZoneId = pin.dataset.zoneId;
        renderMapPins();
        renderZoneInspector();
      };
      pin.addEventListener("click", select);
      pin.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          select();
        }
      });
    });
  }

  function renderZoneInspector() {
    const zone = ZONES.find((z) => z.id === state.selectedZoneId) || ZONES[0];
    const lvl = getLevelMeta(zone.occupancy);
    const openSpots = Math.max(0, Math.round(zone.capacity * (1 - zone.occupancy / 100)));
    const zoneReports = getAllReports().filter((r) => r.location === zone.name).slice(0, 2);

    const container = document.getElementById("zone-inspector");
    container.innerHTML = `
      <div class="inspector-top">
        <div class="inspector-badges">
          <span class="badge badge-${lvl.key}">${lvl.label} • ${zone.occupancy}% Full</span>
          <span class="badge badge-neutral">${escapeHtml(zone.hours)}</span>
        </div>
        <div>
          <h3>${escapeHtml(zone.name)}</h3>
          <p class="muted-text" style="margin-top:0.35rem; font-size:0.9rem;">${escapeHtml(zone.summary)}</p>
        </div>

        <div class="inspector-stats">
          <div class="inspector-stat-box">
            <span>Est. Open Seats</span>
            <strong>${openSpots} / ${zone.capacity}</strong>
          </div>
          <div class="inspector-stat-box">
            <span>Noise Profile</span>
            <strong>${escapeHtml(zone.noise)}</strong>
          </div>
        </div>

        <div class="inspector-sightings">
          <h4>Recent Sightings Here</h4>
          ${
            zoneReports.length
              ? zoneReports
                  .map(
                    (r) => `
                  <div class="mini-sighting">
                    <strong>${escapeHtml(r.title)}</strong>
                    <div class="muted-text">${escapeHtml(r.timeAgo)} • ${r.confirmations} confirmed</div>
                  </div>
                `
                  )
                  .join("")
              : `<div class="muted-text">No active sightings reported in this zone yet.</div>`
          }
        </div>
      </div>

      <div class="inspector-actions">
        <button class="btn btn-secondary" type="button" id="inspector-report-btn">Report Here</button>
        <button class="btn btn-primary" type="button" id="inspector-walk-btn">Safe Walk Here</button>
      </div>
    `;

    document.getElementById("inspector-report-btn").addEventListener("click", () => {
      openReportModal(zone.name);
    });

    document.getElementById("inspector-walk-btn").addEventListener("click", () => {
      const pickupSelect = document.getElementById("sw-pickup");
      const matchingOption = Array.from(pickupSelect.options).find((opt) =>
        opt.value.toLowerCase().includes(zone.shortName.toLowerCase()) ||
        opt.value.toLowerCase().includes(zone.name.toLowerCase())
      );
      if (matchingOption) {
        pickupSelect.value = matchingOption.value;
      }
      document.getElementById("safety-section").scrollIntoView({ behavior: "smooth" });
      showToast(`Safe Walk pickup set near ${zone.name}`);
    });
  }

  function initMap() {
    document.querySelectorAll("[data-zone-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-zone-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.mapFilter = btn.dataset.zoneFilter;
        const firstMatch = ZONES.find(
          (z) => state.mapFilter === "all" || z.category === state.mapFilter
        );
        if (firstMatch) state.selectedZoneId = firstMatch.id;
        renderMapPins();
        renderZoneInspector();
      });
    });

    renderMapPins();
    renderZoneInspector();
  }

  // --- Spaces Grid ---
  function renderSpaces() {
    const grid = document.getElementById("spaces-grid");
    document.getElementById("starred-count").textContent = String(state.starredIds.length);

    let list = [...SPACES];
    if (state.starredOnly) {
      list = list.filter((s) => state.starredIds.includes(s.id));
    }

    if (state.spacesSort === "quietest") {
      list.sort((a, b) => a.occupancy - b.occupancy);
    } else if (state.spacesSort === "busiest") {
      list.sort((a, b) => b.occupancy - a.occupancy);
    } else {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">No pinned spaces yet. Click the star icon on any space to pin it here.</div>`;
      return;
    }

    grid.innerHTML = list
      .map((s) => {
        const lvl = getLevelMeta(s.occupancy);
        const isStarred = state.starredIds.includes(s.id);
        const freeSeats = Math.max(0, Math.round(s.capacity * (1 - s.occupancy / 100)));
        return `
          <article class="space-card">
            <div class="space-top">
              <div>
                <h3 class="space-name">${escapeHtml(s.name)}</h3>
                <span class="space-zone">${escapeHtml(s.zone)} • ${escapeHtml(s.noise)}</span>
              </div>
              <button class="star-btn ${isStarred ? "starred" : ""}" data-star-id="${s.id}" aria-label="${isStarred ? "Unpin" : "Pin"} ${escapeHtml(s.name)}" title="Pin space">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${isStarred ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              </button>
            </div>

            <div>
              <div class="space-meter-head">
                <span class="badge badge-${lvl.key}">${lvl.label} (${s.occupancy}%)</span>
                <span class="mono muted-text">~${freeSeats} seats free</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill fill-${lvl.key}" style="width:${s.occupancy}%"></div>
              </div>
            </div>

            <div class="space-tags">
              ${s.tags.map((t) => `<span class="space-tag">${escapeHtml(t)}</span>`).join("")}
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-star-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.starId;
        if (state.starredIds.includes(id)) {
          state.starredIds = state.starredIds.filter((x) => x !== id);
        } else {
          state.starredIds = [...state.starredIds, id];
        }
        saveJson(STORAGE_KEYS.starred, state.starredIds);
        renderSpaces();
      });
    });
  }

  function initSpaces() {
    document.getElementById("filter-starred-only").addEventListener("change", (e) => {
      state.starredOnly = e.target.checked;
      renderSpaces();
    });

    document.getElementById("spaces-sort").addEventListener("change", (e) => {
      state.spacesSort = e.target.value;
      renderSpaces();
    });

    renderSpaces();
  }

  // --- Campus Live Feed ---
  function getCategoryBadgeClass(cat) {
    if (cat === "Safety") return "badge-busy";
    if (cat === "Transit") return "badge-moderate";
    if (cat === "Spaces") return "badge-quiet";
    return "badge-neutral";
  }

  function renderFeed() {
    const listEl = document.getElementById("feed-list");
    const q = state.feedSearch.trim().toLowerCase();

    const filtered = getAllReports().filter((r) => {
      const catMatch = state.feedFilter === "all" || r.category === state.feedFilter;
      const textMatch =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.details.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state">No sightings match your current filter. Try clearing the search or post a new update!</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((r) => {
        const isConfirmed = state.confirmedIds.includes(r.id);
        const count = r.confirmations + (isConfirmed ? 1 : 0);
        return `
          <article class="feed-card">
            <div class="feed-card-head">
              <span class="badge ${getCategoryBadgeClass(r.category)}">${escapeHtml(r.category)}</span>
              <span class="mono muted-text">${escapeHtml(r.location)} • ${escapeHtml(r.timeAgo)}</span>
            </div>
            <h3 class="feed-title">${escapeHtml(r.title)}</h3>
            <p class="feed-details">${escapeHtml(r.details)}</p>
            <div class="feed-card-foot">
              <span>${escapeHtml(r.author)}</span>
              <button class="confirm-btn ${isConfirmed ? "confirmed" : ""}" data-confirm-id="${r.id}" type="button">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>
                <span>${isConfirmed ? "Confirmed" : "Confirm"} (${count})</span>
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-confirm-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.confirmId;
        if (state.confirmedIds.includes(id)) {
          state.confirmedIds = state.confirmedIds.filter((x) => x !== id);
        } else {
          state.confirmedIds = [...state.confirmedIds, id];
          showToast("Sighting confirmed — thank you!");
        }
        saveJson(STORAGE_KEYS.confirmed, state.confirmedIds);
        renderFeed();
      });
    });
  }

  function initFeed() {
    document.querySelectorAll("[data-feed-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-feed-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.feedFilter = btn.dataset.feedFilter;
        renderFeed();
      });
    });

    document.getElementById("feed-search").addEventListener("input", (e) => {
      state.feedSearch = e.target.value;
      renderFeed();
    });

    renderFeed();
  }

  // --- Safe Walk Form ---
  function initSafeWalk() {
    const form = document.getElementById("safewalk-form");
    const statusBox = document.getElementById("safewalk-status");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const pickup = document.getElementById("sw-pickup").value;
      const dropoff = document.getElementById("sw-dropoff").value;
      const group = document.getElementById("sw-group").value;
      const note = document.getElementById("sw-note").value.trim();

      if (pickup === dropoff) {
        showToast("Please select a different destination from your pickup location.");
        return;
      }

      const code = `SW-${Math.floor(1000 + Math.random() * 9000)}`;
      const eta = Math.floor(2 + Math.random() * 3);

      statusBox.hidden = false;
      statusBox.innerHTML = `
        <h4>Escort Dispatched • ID ${code}</h4>
        <p>
          Two Campus Eye safety escorts are en route to <strong>${escapeHtml(pickup)}</strong> (ETA <strong>${eta} min</strong>) for a party of ${escapeHtml(group)} heading to <strong>${escapeHtml(dropoff)}</strong>.
          ${note ? `<br/><span class="muted-text">Note shared: "${escapeHtml(note)}"</span>` : ""}
        </p>
      `;
      showToast(`Safe Walk ${code} confirmed — ETA ${eta} min`);
    });
  }

  // --- Events Radar ---
  function renderEvents() {
    const grid = document.getElementById("events-grid");
    grid.innerHTML = EVENTS.map((ev) => {
      const going = state.rsvpIds.includes(ev.id);
      const count = ev.interested + (going ? 1 : 0);
      return `
        <article class="event-card">
          <span class="event-time">${escapeHtml(ev.time)}</span>
          <h3 class="event-title">${escapeHtml(ev.title)}</h3>
          <p class="event-loc">${escapeHtml(ev.location)}</p>
          <div class="event-foot">
            <span class="muted-text mono">${count} going</span>
            <button class="confirm-btn ${going ? "confirmed" : ""}" data-rsvp-id="${ev.id}" type="button">
              ${going ? "Going ✓" : "Interested"}
            </button>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-rsvp-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.rsvpId;
        if (state.rsvpIds.includes(id)) {
          state.rsvpIds = state.rsvpIds.filter((x) => x !== id);
        } else {
          state.rsvpIds = [...state.rsvpIds, id];
          showToast("Saved to your today's campus radar");
        }
        saveJson(STORAGE_KEYS.rsvps, state.rsvpIds);
        renderEvents();
      });
    });
  }

  // --- Report Modal ---
  function openReportModal(prefillZone) {
    const modal = document.getElementById("report-modal");
    if (prefillZone) {
      const locSelect = document.getElementById("rep-location");
      const hasOpt = Array.from(locSelect.options).some((o) => o.value === prefillZone);
      if (hasOpt) locSelect.value = prefillZone;
    }
    modal.hidden = false;
    document.getElementById("rep-title").focus();
  }

  function closeReportModal() {
    document.getElementById("report-modal").hidden = true;
  }

  function initReportModal() {
    const modal = document.getElementById("report-modal");
    document.getElementById("open-report-btn").addEventListener("click", () => openReportModal());
    document.getElementById("feed-report-btn").addEventListener("click", () => openReportModal());
    document.getElementById("close-report-modal").addEventListener("click", closeReportModal);
    document.getElementById("cancel-report-modal").addEventListener("click", closeReportModal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeReportModal();
    });

    document.getElementById("report-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const newReport = {
        id: `custom-${Date.now()}`,
        category: document.getElementById("rep-category").value,
        location: document.getElementById("rep-location").value,
        title: document.getElementById("rep-title").value.trim(),
        details: document.getElementById("rep-details").value.trim(),
        author: "You • Campus Eye",
        timeAgo: "Just now",
        confirmations: 1,
      };

      state.customReports = [newReport, ...state.customReports];
      saveJson(STORAGE_KEYS.reports, state.customReports);

      e.target.reset();
      closeReportModal();
      updateHeadlineMetrics();
      renderFeed();
      renderZoneInspector();
      document.getElementById("feed-section").scrollIntoView({ behavior: "smooth" });
      showToast("Sighting published to Campus Eye Live Feed");
    });
  }

  // --- Quick Search Modal (Ctrl+K) ---
  function openSearchModal() {
    const modal = document.getElementById("search-modal");
    const input = document.getElementById("global-search-input");
    modal.hidden = false;
    input.value = "";
    renderSearchResults("");
    input.focus();
  }

  function closeSearchModal() {
    document.getElementById("search-modal").hidden = true;
  }

  function renderSearchResults(query) {
    const container = document.getElementById("global-search-results");
    const q = query.trim().toLowerCase();

    const items = [
      ...ZONES.map((z) => ({
        type: "Zone",
        title: z.name,
        meta: `${z.occupancy}% full • ${z.noise}`,
        action: () => {
          state.selectedZoneId = z.id;
          state.mapFilter = "all";
          document.querySelectorAll("[data-zone-filter]").forEach((b) => {
            b.classList.toggle("active", b.dataset.zoneFilter === "all");
          });
          renderMapPins();
          renderZoneInspector();
          document.getElementById("map-section").scrollIntoView({ behavior: "smooth" });
        },
      })),
      ...SPACES.map((s) => ({
        type: "Space",
        title: s.name,
        meta: `${s.occupancy}% full • ${s.zone}`,
        action: () => {
          document.getElementById("spaces-section").scrollIntoView({ behavior: "smooth" });
        },
      })),
      ...getAllReports().map((r) => ({
        type: r.category,
        title: r.title,
        meta: `${r.location} • ${r.timeAgo}`,
        action: () => {
          document.getElementById("feed-section").scrollIntoView({ behavior: "smooth" });
        },
      })),
      ...EVENTS.map((ev) => ({
        type: "Event",
        title: ev.title,
        meta: `${ev.time} • ${ev.location}`,
        action: () => {
          document.getElementById("events-section").scrollIntoView({ behavior: "smooth" });
        },
      })),
    ];

    const matches = items
      .filter(
        (it) =>
          !q ||
          it.title.toLowerCase().includes(q) ||
          it.meta.toLowerCase().includes(q) ||
          it.type.toLowerCase().includes(q)
      )
      .slice(0, 8);

    if (!matches.length) {
      container.innerHTML = `<div class="muted-text" style="padding:1.25rem; text-align:center;">No campus matches found for "${escapeHtml(query)}"</div>`;
      return;
    }

    container.innerHTML = matches
      .map(
        (m, idx) => `
        <button class="search-result-item" type="button" data-search-idx="${idx}">
          <div>
            <div style="font-weight:600; font-size:0.92rem;">${escapeHtml(m.title)}</div>
            <div class="muted-text">${escapeHtml(m.meta)}</div>
          </div>
          <span class="badge badge-neutral">${escapeHtml(m.type)}</span>
        </button>
      `
      )
      .join("");

    container.querySelectorAll("[data-search-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const match = matches[Number(btn.dataset.searchIdx)];
        closeSearchModal();
        if (match) match.action();
      });
    });
  }

  function initSearchModal() {
    const modal = document.getElementById("search-modal");
    document.getElementById("search-trigger").addEventListener("click", openSearchModal);
    document.getElementById("close-search-modal").addEventListener("click", closeSearchModal);
    document.getElementById("global-search-input").addEventListener("input", (e) => {
      renderSearchResults(e.target.value);
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeSearchModal();
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === "Escape") {
        closeSearchModal();
        closeReportModal();
      }
    });
  }

  // --- Boot ---
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initChrome();
    initHeroPanel();
    initMap();
    initSpaces();
    initFeed();
    initSafeWalk();
    renderEvents();
    initReportModal();
    initSearchModal();
    updateHeadlineMetrics();
  });
})();
