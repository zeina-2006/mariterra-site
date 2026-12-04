
"use strict";

/* ==========================================
   MARITERRA — ACADEMIC HUB
   Central Discipline Routing System
   22 Predefined Academic Destinations
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

  /* ------------------------------------------
     PAGE LOADER
  ------------------------------------------ */

  const loader = $("#pageLoader");

  function hideLoader() {
    loader?.classList.add("loaded");
  }

  window.addEventListener("load", () => {
    window.setTimeout(hideLoader, 450);
  });

  window.setTimeout(hideLoader, 3000);

  /* ------------------------------------------
     MOBILE NAVIGATION
  ------------------------------------------ */

  const menuToggle = $("#menuToggle");
  const headerNav = $("#headerNav");

  function closeMobileMenu() {
    headerNav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
  }

  menuToggle?.addEventListener("click", () => {
    if (!headerNav) return;

    const isOpen = headerNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  $$(".header-nav a").forEach(link => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("click", event => {
    if (
      headerNav?.classList.contains("open") &&
      !headerNav.contains(event.target) &&
      !menuToggle?.contains(event.target)
    ) {
      closeMobileMenu();
    }
  });

  /* ------------------------------------------
     CENTRAL DISCIPLINE ROUTING

     All 22 destinations are predefined here.

     Future pages can be created using these
     exact filenames without changing the
     Academic Hub card-generation system.
  ------------------------------------------ */

  const disciplineRoutes = Object.freeze({

    "01": {
      file: "maritime-navigation.html",
      topic: "maritime-navigation"
    },

    "02": {
      file: "celestial-navigation.html",
      topic: "celestial-navigation"
    },

    "03": {
      file: "electronic-navigation.html",
      topic: "electronic-navigation",
      standalone: true
    },

    "04": {
      file: "radar-arpa.html",
      topic: "radar-arpa"
    },

    "05": {
      file: "marine-meteorology.html",
      topic: "marine-meteorology"
    },

    "06": {
      file: "hydrography.html",
      topic: "hydrography"
    },

    "07": {
      file: "marine-diesel-engines.html",
      topic: "marine-diesel-engines"
    },

        "08": {
      file: "marine-propulsion-systems.html",
      topic: "marine-propulsion-systems"
    },

    "09": {
      file: "thermodynamics-fluid-mechanics.html",
      topic: "thermodynamics-fluid-mechanics"
    },

    "10": {
      file: "auxiliary-machinery.html",
      topic: "auxiliary-machinery",
      standalone: true
    },

    "11": {
      file: "marine-electrical-engineering.html",
      topic: "marine-electrical-engineering"
    },

    "12": {
      file: "automation-control-systems.html",
      topic: "automation-control"
    },

    "13": {
      file: "naval-architecture.html",
      topic: "naval-architecture"
    },

    "14": {
      file: "ship-stability.html",
      topic: "ship-stability"
    },

    "15": {
      file: "ship-structures.html",
      topic: "ship-structures-materials"
    },

    "16": {
      file: "ship-design-construction.html",
      topic: "ship-design-construction"
    },

    "17": {
      file: "maritime-transport-logistics.html",
      topic: "maritime-transport-logistics"
    },

    "18": {
      file: "cargo-handling-stowage.html",
      topic: "cargo-handling-stowage"
    },

    "19": {
      file: "port-operations.html",
      topic: "port-operations"
    },

    "20": {
      file: "maritime-safety.html",
      topic: "maritime-safety"
    },

    "21": {
      file: "maritime-law.html",
      topic: "maritime-law-regulations"
    },

    "22": {
      file: "marine-environment-oceanography.html",
      topic: "marine-environment-oceanography"
    }

  });

  /*
    Generate the destination from the central map.
    Electronic Navigation and Auxiliary Machinery
    receive their topic query parameters.
  */

  function getDisciplineDestination(item) {

    const route = disciplineRoutes[item.id];

    if (!route) {
      console.error(
        `MARITERRA: No route configured for discipline ${item.id}`
      );

      return null;
    }

    const url = new URL(route.file, window.location.href);

    if (route.topic) {
      url.searchParams.set("topic", route.topic);
    }

    return url.href;
  }

  /* ------------------------------------------
     ACADEMIC DISCIPLINES DATA
  ------------------------------------------ */

  const disciplines = [

    // GROUP 01 — NAVIGATION

    {
      id: "01",
      name: "Maritime Navigation",
      category: "NAVIGATION",
      group: "navigation",
      icon: "compass",
      image: "images/discipline-01-navigation.png",
      description: "Navigation principles, position fixing, voyage planning and safe ship navigation."
    },
    {
      id: "02",
      name: "Celestial Navigation",
      category: "NAVIGATION",
      group: "navigation",
      icon: "sun",
      image: "images/discipline-02-celestial-navigation.png",
      description: "Celestial observations, astronomical positioning and traditional navigation calculations."
    },
    {
      id: "03",
      name: "Electronic Navigation & ECDIS",
      category: "NAVIGATION SYSTEMS",
      group: "navigation",
      icon: "monitor",
      image: "images/discipline-03-electronic-navigation.png",
      description: "Electronic chart systems, digital navigation data and integrated bridge technologies."
    },
    {
      id: "04",
      name: "Radar & ARPA Systems",
      category: "NAVIGATION SYSTEMS",
      group: "navigation",
      icon: "radar",
      image: "images/discipline-04-radar-arpa.png",
      description: "Radar principles, target tracking, collision assessment and ARPA operations."
    },
    {
      id: "05",
      name: "Marine Meteorology",
      category: "NAUTICAL SCIENCES",
      group: "navigation",
      icon: "cloud-sun",
      image: "images/discipline-05-marine-meteorology.png",
      description: "Weather systems, marine forecasts, atmospheric conditions and ocean weather."
    },
    {
      id: "06",
      name: "Hydrography & Ocean Surveying",
      category: "NAUTICAL SCIENCES",
      group: "navigation",
      icon: "waves",
      image: "images/discipline-06-hydrography.png",
      description: "Bathymetric surveys, seabed mapping, hydrographic data and ocean measurements."
    },

    // GROUP 02 — ENGINEERING

    {
      id: "07",
      name: "Marine Diesel Engines",
      category: "MARINE ENGINEERING",
      group: "engineering",
      icon: "settings",
      image: "images/discipline-07-diesel-engines.png",
      description: "Diesel engine principles, combustion, performance, maintenance and troubleshooting."
    },
    {
      id: "08",
      name: "Marine Propulsion Systems",
      category: "MARINE ENGINEERING",
      group: "engineering",
      icon: "gauge",
      image: "images/discipline-08-marine-propulsion.png",
      description: "Propulsion machinery, propellers, shafting, power transmission and efficiency."
    },
    {
      id: "09",
      name: "Thermodynamics & Fluid Mechanics",
      category: "ENGINEERING SCIENCES",
      group: "engineering",
      icon: "flame",
      image: "images/discipline-09-thermodynamics.png",
      description: "Energy conversion, thermodynamic cycles, fluid flow and engineering applications."
    },
    {
      id: "10",
      name: "Auxiliary Machinery",
      category: "MARINE ENGINEERING",
      group: "engineering",
      icon: "cog",
      image: "images/discipline-10-auxiliary-machinery.png",
      description: "Pumps, compressors, boilers, separators and essential auxiliary ship systems."
    },
    {
      id: "11",
      name: "Marine Electrical Engineering",
      category: "ELECTRICAL SYSTEMS",
      group: "engineering",
      icon: "zap",
      image: "images/discipline-11-marine-electrical.png",
      description: "Marine power generation, distribution, electrical machines and shipboard systems."
    },

    // GROUP 03 — NAVAL ARCHITECTURE

    {
      id: "12",
      name: "Automation & Control Systems",
      category: "CONTROL ENGINEERING",
      group: "architecture",
      icon: "workflow",
      image: "images/discipline-12-automation-control.png",
      description: "Instrumentation, automation, control loops and integrated machinery monitoring."
    },
    {
      id: "13",
      name: "Naval Architecture",
      category: "SHIP DESIGN",
      group: "architecture",
      icon: "ship",
      image: "images/discipline-13-naval-architecture.png",
      description: "Ship geometry, design principles, hull forms and naval architectural concepts."
    },
    {
      id: "14",
      name: "Ship Stability & Hydrodynamics",
      category: "SHIP DESIGN",
      group: "architecture",
      icon: "waves",
      image: "images/discipline-14-ship-stability.png",
      description: "Ship equilibrium, stability criteria, resistance, motion and hydrodynamic behavior."
    },
    {
      id: "15",
      name: "Ship Structures & Materials",
      category: "SHIP CONSTRUCTION",
      group: "architecture",
      icon: "layers",
      image: "images/discipline-15-ship-structures.png",
      description: "Structural design, marine materials, stresses, fatigue and corrosion."
    },

    // GROUP 04 — OPERATIONS

    {
      id: "16",
      name: "Ship Design & Construction",
      category: "SHIPBUILDING",
      group: "operations",
      icon: "ruler",
      image: "images/discipline-16-ship-design.png",
      description: "Ship design processes, construction methods, production and shipyard engineering."
    },
    {
      id: "17",
      name: "Maritime Transport & Logistics",
      category: "MARITIME BUSINESS",
      group: "operations",
      icon: "container",
      image: "images/discipline-17-maritime-logistics.png",
      description: "Shipping networks, cargo flows, maritime supply chains and transport economics."
    },
    {
      id: "18",
      name: "Cargo Handling & Stowage",
      category: "CARGO OPERATIONS",
      group: "operations",
      icon: "package",
      image: "images/discipline-18-cargo-handling.png",
      description: "Cargo operations, stowage planning, securing, loading and unloading procedures."
    },

    // GROUP 05 — SAFETY & ENVIRONMENT

    {
      id: "19",
      name: "Port Operations",
      category: "MARITIME OPERATIONS",
      group: "safety",
      icon: "anchor",
      image: "images/discipline-19-port-operations.png",
      description: "Port management, terminal operations, vessel services and port logistics."
    },
    {
      id: "20",
      name: "Maritime Safety & Emergency Management",
      category: "MARITIME SAFETY",
      group: "safety",
      icon: "shield-check",
      image: "images/discipline-20-maritime-safety.png",
      description: "Safety management, risk assessment, emergency response and maritime procedures."
    },
    {
      id: "21",
      name: "Maritime Law & Regulations",
      category: "MARITIME LAW",
      group: "safety",
      icon: "scale",
      image: "images/discipline-21-maritime-law.png",
      description: "International maritime conventions, legal frameworks and regulatory responsibilities."
    },
    {
      id: "22",
      name: "Marine Environment & Oceanography",
      category: "MARINE SCIENCE",
      group: "safety",
      icon: "leaf",
      image: "images/discipline-22-marine-environment.png",
      description: "Ocean systems, marine ecosystems, pollution, conservation and environmental science."
    }

  ];

  /* ------------------------------------------
     ROUTE CONFIGURATION VALIDATION
  ------------------------------------------ */

  const disciplineIds = new Set(disciplines.map(item => item.id));

  disciplines.forEach(item => {
    if (!disciplineRoutes[item.id]) {
      console.error(
        `MARITERRA: Missing destination for ${item.id} — ${item.name}`
      );
    }
  });

  Object.keys(disciplineRoutes).forEach(id => {
    if (!disciplineIds.has(id)) {
      console.warn(
        `MARITERRA: Route ${id} has no matching discipline card`
      );
    }
  });

  /* ------------------------------------------
     GROUP TARGETS
  ------------------------------------------ */

  const groupTargets = {
    navigation: $("#navigationGrid"),
    engineering: $("#engineeringGrid"),
    architecture: $("#architectureGrid"),
    operations: $("#operationsGrid"),
    safety: $("#safetyGrid")
  };

  /* ------------------------------------------
     DISCIPLINE CARD CREATION
  ------------------------------------------ */

  function createDisciplineCard(item, index) {

    const destination = getDisciplineDestination(item);

    const card = document.createElement("article");

    card.className = "discipline-card";
    card.dataset.group = item.group;
    card.dataset.disciplineId = item.id;
    card.dataset.destination = destination || "";
    card.dataset.search =
      `${item.name} ${item.category} ${item.description}`.toLowerCase();

    // IMAGE

    const image = document.createElement("img");

    image.src = item.image;
    image.alt = `${item.name} — MARITERRA Academic Hub`;
    image.loading = "lazy";
    image.decoding = "async";

    image.addEventListener("error", () => {
      console.warn(`MARITERRA image not found: ${item.image}`);
      image.classList.add("image-error");
      image.style.display = "none";
    });

    const imageArea = document.createElement("div");
    imageArea.className = "discipline-image";

    // FIELD NUMBER

    const number = document.createElement("span");
    number.className = "discipline-number";
    number.textContent = `FIELD ${item.id}`;

    // IMAGE ICON

    const imageIcon = document.createElement("span");
    imageIcon.className = "discipline-image-icon";

    const iconElement = document.createElement("i");
    iconElement.setAttribute("data-lucide", item.icon);

    imageIcon.appendChild(iconElement);
    imageArea.append(image, number, imageIcon);

    // CARD BODY

    const body = document.createElement("div");
    body.className = "discipline-body";

    const category = document.createElement("span");
    category.className = "discipline-category";
    category.textContent = item.category;

    const title = document.createElement("h4");
    title.textContent = item.name;

    const description = document.createElement("p");
    description.textContent = item.description;

    // FOOTER

    const footer = document.createElement("div");
    footer.className = "discipline-footer";

    const action = document.createElement("span");
    action.textContent = "EXPLORE DISCIPLINE";

    const arrow = document.createElement("i");
    arrow.setAttribute("data-lucide", "arrow-up-right");

    footer.append(action, arrow);
    body.append(category, title, description, footer);
    card.append(imageArea, body);

    // ACCESSIBILITY

    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "link");
    card.setAttribute("aria-label", `Explore ${item.name}`);

    if (destination) {
      card.setAttribute("aria-roledescription", "navigation link");
    } else {
      card.setAttribute("aria-disabled", "true");
    }

    // CARD NAVIGATION

    function openDiscipline() {
      if (!destination) return;
      window.location.href = destination;
    }

    card.addEventListener("click", openDiscipline);

    card.addEventListener("keydown", event => {

      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDiscipline();
      }

    });

    card.style.animationDelay = `${(index % 3) * 70}ms`;

    return card;
  }

  /* ------------------------------------------
     RENDER ALL 22 DISCIPLINES
  ------------------------------------------ */

  disciplines.forEach((item, index) => {

    const target = groupTargets[item.group];

    if (target) {
      target.appendChild(createDisciplineCard(item, index));
    } else {
      console.warn(
        `MARITERRA: Missing group container for ${item.name}`
      );
    }

  });

  /* ------------------------------------------
     SEARCH + FILTER
  ------------------------------------------ */

  const searchInput = $("#disciplineSearch");
  const filterButtons = $$(".filter-btn");
  const disciplineGroups = $$(".discipline-group");
  const noResults = $("#noResults");
  const visibleCount = $("#visibleCount");

  let activeFilter = "all";

  function filterDisciplines() {

    const query = (searchInput?.value || "")
      .trim()
      .toLowerCase();

    let totalVisible = 0;

    $$(".discipline-card").forEach(card => {

      const matchesText =
        card.dataset.search.includes(query);

      const matchesGroup =
        activeFilter === "all" ||
        card.dataset.group === activeFilter;

      const isVisible = matchesText && matchesGroup;

      card.hidden = !isVisible;

      if (isVisible) totalVisible++;

    });

    disciplineGroups.forEach(group => {

      const hasVisibleCards =
        $$(".discipline-card:not([hidden])", group).length > 0;

      group.hidden = !hasVisibleCards;

    });

    if (visibleCount) {
      visibleCount.textContent = totalVisible;
    }

    if (noResults) {
      noResults.hidden = totalVisible !== 0;
    }

  }

  searchInput?.addEventListener("input", filterDisciplines);

  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      filterButtons.forEach(item =>
        item.classList.remove("active")
      );

      button.classList.add("active");

      activeFilter = button.dataset.filter || "all";

      filterDisciplines();

    });

  });

  /* ------------------------------------------
     GLOBAL EDUCATION DIRECTORY
  ------------------------------------------ */

  const institutions = [

    {
      country: "Egypt",
      name: "Arab Academy for Science, Technology and Maritime Transport",
      short: "AASTMT",
      description: "Maritime transport, engineering, technology and related academic fields.",
      url: "https://aast.edu/"
    },
    {
      country: "United Kingdom",
      name: "University of Southampton",
      short: "SOUTHAMPTON",
      description: "Marine engineering, ocean science, ship science and research.",
      url: "https://www.southampton.ac.uk/"
    },
    {
      country: "Singapore",
      name: "National University of Singapore",
      short: "NUS",
      description: "Engineering, ocean-related research and maritime-linked studies.",
      url: "https://nus.edu.sg/"
    },
    {
      country: "Türkiye",
      name: "Istanbul Technical University",
      short: "ITU",
      description: "Maritime faculties, naval architecture and marine engineering.",
      url: "https://www.itu.edu.tr/"
    },
    {
      country: "Australia",
      name: "University of Tasmania",
      short: "UTAS",
      description: "Marine and Antarctic science, ocean research and maritime studies.",
      url: "https://www.utas.edu.au/"
    },
    {
      country: "China",
      name: "Shanghai Jiao Tong University",
      short: "SJTU",
      description: "Naval architecture, ocean engineering and marine technology.",
      url: "https://en.sjtu.edu.cn/"
    },
    {
      country: "India",
      name: "Indian Maritime University",
      short: "IMU",
      description: "Maritime education, nautical science and marine engineering.",
      url: "https://www.imu.edu.in/"
    },
    {
      country: "Japan",
      name: "Tokyo University of Marine Science and Technology",
      short: "TUMSAT",
      description: "Marine science, maritime systems and ocean-related education.",
      url: "https://www.kaiyodai.ac.jp/"
    },
    {
      country: "South Korea",
      name: "Korea Maritime & Ocean University",
      short: "KMOU",
      description: "Maritime sciences, ocean engineering and marine transportation.",
      url: "https://www.kmou.ac.kr/"
    },
    {
      country: "Poland",
      name: "Gdynia Maritime University",
      short: "GMU",
      description: "Navigation, marine engineering and maritime transport.",
      url: "https://umg.edu.pl/"
    },
    {
      country: "United States",
      name: "United States Merchant Marine Academy",
      short: "USMMA",
      description: "Merchant marine education and professional maritime training.",
      url: "https://www.usmma.edu/"
    }

  ];

  const institutionGrid = $("#institutionGrid");
  const institutionCount = $("#institutionCount");
  const countryButtons = $$(".country-btn");

  function renderInstitutions(country = "all") {

    if (!institutionGrid) return;

    institutionGrid.replaceChildren();

    const selected = country === "all"
      ? institutions
      : institutions.filter(item => item.country === country);

    selected.forEach(item => {

      const card = document.createElement("article");
      card.className = "institution-card";

      const countryLabel = document.createElement("span");
      countryLabel.textContent = item.country.toUpperCase();

      const name = document.createElement("h4");
      name.textContent = item.name;

      const description = document.createElement("p");
      description.textContent = item.description;

      const link = document.createElement("a");

      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Official Website ↗";

      card.append(countryLabel, name, description, link);

      institutionGrid.appendChild(card);

    });

    if (institutionCount) {

      institutionCount.textContent =
        country === "all"
          ? `${institutions.length} INSTITUTIONS · ${new Set(institutions.map(item => item.country)).size} COUNTRIES`
          : `${selected.length} INSTITUTION${selected.length === 1 ? "" : "S"}`;

    }

  }

  countryButtons.forEach(button => {

    button.addEventListener("click", () => {

      countryButtons.forEach(item =>
        item.classList.remove("active")
      );

      button.classList.add("active");

      renderInstitutions(button.dataset.country || "all");

    });

  });

  renderInstitutions();

  /* ------------------------------------------
     SCROLL REVEAL
  ------------------------------------------ */

  const revealElements = $$(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          revealObserver.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    });

    revealElements.forEach(element =>
      revealObserver.observe(element)
    );

  } else {

    revealElements.forEach(element =>
      element.classList.add("visible")
    );

  }

  /* ------------------------------------------
     ICON INITIALIZATION
  ------------------------------------------ */

  function refreshIcons() {

    if (window.lucide?.createIcons) {
      window.lucide.createIcons();
    }

  }

  refreshIcons();

  /* ------------------------------------------
     FOOTER YEAR
  ------------------------------------------ */

  const year = $("#currentYear");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------
     FINAL INITIALIZATION
  ------------------------------------------ */

  filterDisciplines();

});