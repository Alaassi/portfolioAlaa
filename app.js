(function () {
  const projects = window.PORTFOLIO_PROJECTS || [];

  const featuredGrid = document.getElementById("featuredGrid");
  const projectsGrid = document.getElementById("projectsGrid");
  const emptyState = document.getElementById("emptyState");
  const visibleCount = document.getElementById("visibleCount");
  const heroTotalCount = document.getElementById("heroTotalCount");
  const heroDemoCount = document.getElementById("heroDemoCount");
  const navDemoCount = document.getElementById("navDemoCount");
  const metricProjectCount = document.getElementById("metricProjectCount");
  const metricDemoCount = document.getElementById("metricDemoCount");
  const demoVisibleCount = document.getElementById("demoVisibleCount");
  const searchInput = document.getElementById("projectSearch");
  const clearFiltersBtn = document.getElementById("clearFilters");
  const resetEmptyBtn = document.getElementById("resetEmptyBtn");
  const filterPills = Array.from(document.querySelectorAll(".filter-pill"));
  const demoFilterPills = Array.from(document.querySelectorAll(".demo-filter-pill"));
  const domainJumps = Array.from(document.querySelectorAll(".domain-jump"));
  const skillChips = Array.from(document.querySelectorAll(".skill-chip"));

  // Theater elements
  const theaterVideo = document.getElementById("theaterVideo");
  const theaterBadge = document.getElementById("theaterBadge");
  const theaterCounter = document.getElementById("theaterCounter");
  const theaterTitle = document.getElementById("theaterTitle");
  const theaterDesc = document.getElementById("theaterDesc");
  const theaterTags = document.getElementById("theaterTags");
  const theaterProjectBtn = document.getElementById("theaterProjectBtn");
  const prevDemoBtn = document.getElementById("prevDemoBtn");
  const nextDemoBtn = document.getElementById("nextDemoBtn");
  const demoStrip = document.getElementById("demoStrip");

  const modal = document.getElementById("projectModal");
  const modalContent = document.getElementById("modalContent");
  const modalClose = document.getElementById("modalClose");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const copyEmailBtn = document.getElementById("copyEmailBtn");

  let activeFilter = "all";
  let activeDemoFilter = "all";
  let searchQuery = "";
  let activeDemoIndex = 0;

  // Build flat list of unique demos linked to their parent project
  const allDemos = [];
  const seenVideos = new Set();
  projects.forEach((p) => {
    (p.videos || []).forEach((v) => {
      if (seenVideos.has(v.src)) return;
      seenVideos.add(v.src);
      allDemos.push({
        project: p,
        title: v.title || p.title,
        src: v.src,
        poster: v.poster || "",
        caption: v.caption
      });
    });
  });

  function getVisibleDemos() {
    if (activeDemoFilter === "all") return allDemos;
    return allDemos.filter((d) => d.project.category === activeDemoFilter);
  }

  // Theme management
  const savedTheme = localStorage.getItem("alaa-portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }
  themeToggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("alaa-portfolio-theme", next);
  });

  // Mobile menu
  menuToggle?.addEventListener("click", () => {
    const isHidden = mobileNav.hasAttribute("hidden");
    if (isHidden) {
      mobileNav.removeAttribute("hidden");
      menuToggle.setAttribute("aria-expanded", "true");
    } else {
      mobileNav.setAttribute("hidden", "");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.setAttribute("hidden", "");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Copy email
  copyEmailBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("ala.sassi@isimg.tn");
      const original = copyEmailBtn.textContent;
      copyEmailBtn.textContent = "Email copié !";
      setTimeout(() => {
        copyEmailBtn.textContent = original;
      }, 2000);
    } catch {
      window.location.href = "mailto:ala.sassi@isimg.tn";
    }
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Custom schematic SVG visuals for projects without screenshots/video posters
  function buildSchematicSvg(project) {
    const palettes = {
      robotics: { bg: "#1a1118", stroke: "#fb7185", glow: "rgba(244,63,94,0.22)", label: "ROBOTICS // AUTONOMY" },
      embedded: { bg: "#141820", stroke: "#f59e0b", glow: "rgba(245,158,11,0.22)", label: "HW // REALTIME" },
      iot: { bg: "#0f1c22", stroke: "#14b8a6", glow: "rgba(20,184,166,0.22)", label: "IIoT // TELEMETRY" },
      ai: { bg: "#141729", stroke: "#818cf8", glow: "rgba(129,140,248,0.22)", label: "AI // INFERENCE" },
      web: { bg: "#0f1f1a", stroke: "#10b981", glow: "rgba(16,185,129,0.22)", label: "APP // CHAIN" }
    };
    const p = palettes[project.category] || palettes.iot;
    const type = project.schematicType || "iot";

    let artwork = "";
    if (type === "robot") {
      artwork = `
        <circle cx="115" cy="90" r="34" fill="${p.glow}" stroke="${p.stroke}" stroke-width="2"/>
        <circle cx="115" cy="90" r="10" fill="${p.stroke}"/>
        <path d="M149 90 L225 90" stroke="${p.stroke}" stroke-width="2" stroke-dasharray="5 4"/>
        <rect x="225" y="52" width="120" height="76" rx="10" fill="#1e293b" stroke="${p.stroke}" stroke-width="1.6"/>
        <text x="285" y="83" fill="#f8fafc" font-size="10.5" text-anchor="middle" font-family="monospace">PERCEPTION</text>
        <text x="285" y="102" fill="#cbd5e1" font-size="9.5" text-anchor="middle" font-family="monospace">→ CONTRÔLE</text>
        <text x="200" y="156" fill="#94a3b8" font-size="10" text-anchor="middle" font-family="monospace">ROBOTIQUE &amp; ASSERVISSEMENT</text>
      `;
    } else if (type === "can" || type === "autosar") {
      artwork = `
        <line x1="55" y1="95" x2="345" y2="95" stroke="${p.stroke}" stroke-width="3" stroke-dasharray="6 4"/>
        <rect x="48" y="45" width="76" height="32" rx="6" fill="#1e293b" stroke="${p.stroke}" stroke-width="1.5"/>
        <text x="86" y="65" fill="#e2e8f0" font-size="10" text-anchor="middle" font-family="monospace">ECU / NODE</text>
        <rect x="162" y="45" width="76" height="32" rx="6" fill="#1e293b" stroke="${p.stroke}" stroke-width="1.5"/>
        <text x="200" y="65" fill="#e2e8f0" font-size="10" text-anchor="middle" font-family="monospace">${type === "can" ? "SENTINELLE" : "RTOS / RTE"}</text>
        <rect x="276" y="45" width="76" height="32" rx="6" fill="#1e293b" stroke="${p.stroke}" stroke-width="1.5"/>
        <text x="314" y="65" fill="#e2e8f0" font-size="10" text-anchor="middle" font-family="monospace">${type === "can" ? "TINYML" : "DIAG"}</text>
        <path d="M86 77 L86 95 M200 77 L200 95 M314 77 L314 95" stroke="${p.stroke}" stroke-width="1.5"/>
        <rect x="105" y="115" width="190" height="30" rx="6" fill="${p.glow}" stroke="${p.stroke}" stroke-width="1.2"/>
        <text x="200" y="134" fill="#f8fafc" font-size="10" text-anchor="middle" font-family="monospace">${type === "can" ? "500 kbps · Anomaly Score" : "Déterminisme Temps Réel"}</text>
      `;
    } else if (type === "scada" || type === "predictive") {
      artwork = `
        <polyline points="40,130 95,122 145,118 195,108 245,86 295,62 350,48" fill="none" stroke="${p.stroke}" stroke-width="2.5"/>
        <line x1="40" y1="88" x2="355" y2="88" stroke="#ef4444" stroke-width="1.3" stroke-dasharray="5 4"/>
        <circle cx="245" cy="86" r="5" fill="#ef4444"/>
        <text x="295" y="82" fill="#fca5a5" font-size="9.5" font-family="monospace">Seuil dérive</text>
        <rect x="45" y="42" width="135" height="28" rx="6" fill="${p.glow}" stroke="${p.stroke}" stroke-width="1"/>
        <text x="112" y="60" fill="#f8fafc" font-size="10" text-anchor="middle" font-family="monospace">EWMA · 19.8j d'avance</text>
      `;
    } else if (type === "rag") {
      artwork = `
        <rect x="40" y="62" width="76" height="50" rx="8" fill="#1e293b" stroke="${p.stroke}"/>
        <text x="78" y="91" fill="#e2e8f0" font-size="10" text-anchor="middle" font-family="monospace">PDF</text>
        <line x1="116" y1="87" x2="152" y2="87" stroke="${p.stroke}" stroke-width="2"/>
        <rect x="152" y="62" width="96" height="50" rx="8" fill="${p.glow}" stroke="${p.stroke}"/>
        <text x="200" y="91" fill="#f8fafc" font-size="10" text-anchor="middle" font-family="monospace">FAISS Index</text>
        <line x1="248" y1="87" x2="282" y2="87" stroke="${p.stroke}" stroke-width="2"/>
        <rect x="282" y="62" width="78" height="50" rx="8" fill="#1e293b" stroke="${p.stroke}"/>
        <text x="321" y="91" fill="#e2e8f0" font-size="10" text-anchor="middle" font-family="monospace">Multi-LLM</text>
      `;
    } else if (type === "vision") {
      artwork = `
        <rect x="128" y="42" width="144" height="96" rx="10" fill="none" stroke="${p.stroke}" stroke-width="1.8" stroke-dasharray="6 4"/>
        <circle cx="176" cy="80" r="8" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
        <circle cx="224" cy="80" r="8" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
        <path d="M178 110 Q200 122 222 110" fill="none" stroke="${p.stroke}" stroke-width="2"/>
        <line x1="118" y1="90" x2="138" y2="90" stroke="${p.stroke}" stroke-width="2"/>
        <line x1="262" y1="90" x2="282" y2="90" stroke="${p.stroke}" stroke-width="2"/>
        <text x="200" y="156" fill="#94a3b8" font-size="10" text-anchor="middle" font-family="monospace">OpenCV / YuNet / YOLOX / MediaPipe</text>
      `;
    } else {
      artwork = `
        <rect x="52" y="54" width="84" height="44" rx="8" fill="#1e293b" stroke="${p.stroke}"/>
        <text x="94" y="80" fill="#e2e8f0" font-size="10" text-anchor="middle" font-family="monospace">SENSOR / EDGE</text>
        <line x1="136" y1="76" x2="162" y2="76" stroke="${p.stroke}" stroke-width="2"/>
        <rect x="162" y="54" width="84" height="44" rx="8" fill="${p.glow}" stroke="${p.stroke}"/>
        <text x="204" y="80" fill="#f8fafc" font-size="10" text-anchor="middle" font-family="monospace">BROKER / API</text>
        <line x1="246" y1="76" x2="272" y2="76" stroke="${p.stroke}" stroke-width="2"/>
        <rect x="272" y="54" width="80" height="44" rx="8" fill="#1e293b" stroke="${p.stroke}"/>
        <text x="312" y="80" fill="#e2e8f0" font-size="10" text-anchor="middle" font-family="monospace">DASHBOARD</text>
        <text x="200" y="135" fill="#94a3b8" font-size="10" text-anchor="middle" font-family="monospace">${p.label}</text>
      `;
    }

    return `
      <svg class="schematic" viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(project.title)}">
        <rect width="400" height="185" fill="${p.bg}"/>
        <defs>
          <pattern id="grid-${project.id}" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.9" fill="rgba(148,163,184,0.18)"/>
          </pattern>
        </defs>
        <rect width="400" height="185" fill="url(#grid-${project.id})"/>
        ${artwork}
      </svg>
    `;
  }

  function createProjectCard(project) {
    const card = document.createElement("article");
    card.className = "project-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Voir les détails du projet ${project.title}`);

    const hasImage = project.images && project.images.length > 0;
    const hasVideo = project.videos && project.videos.length > 0;

    let mediaHtml = "";
    if (hasImage) {
      mediaHtml = `<img src="${escapeHtml(project.images[0].src)}" alt="${escapeHtml(project.images[0].caption)}" loading="lazy" />`;
    } else if (hasVideo && project.videos[0].poster) {
      mediaHtml = `<img src="${escapeHtml(project.videos[0].poster)}" alt="${escapeHtml(project.videos[0].caption)}" loading="lazy" />`;
    } else {
      mediaHtml = buildSchematicSvg(project);
    }

    const demoCount = hasVideo ? project.videos.length : 0;
    const demoPill = hasVideo
      ? `<span class="card-demo-pill">▶ ${demoCount > 1 ? demoCount + " Démos" : "Démo vidéo"}</span>`
      : "";
    const topTags = project.stack.slice(0, 4).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");
    const extraCount = project.stack.length > 4 ? `<span class="tag">+${project.stack.length - 4}</span>` : "";

    card.innerHTML = `
      <div class="card-media">
        ${mediaHtml}
        <span class="card-badge-overlay badge-${project.category}">${escapeHtml(project.categoryLabel)}</span>
        <span class="card-year-overlay">${escapeHtml(project.year)}</span>
        ${demoPill}
      </div>
      <div class="card-body">
        <h3 class="card-title">${escapeHtml(project.title)}</h3>
        <p class="card-summary">${escapeHtml(project.summary)}</p>
        <span class="card-highlight">${escapeHtml(project.highlight)}</span>
        <div class="tag-row">${topTags}${extraCount}</div>
      </div>
    `;

    const open = () => openProjectModal(project);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
    return card;
  }

  function updateCategoryCounts() {
    const counts = {
      all: projects.length,
      robotics: projects.filter((p) => p.category === "robotics").length,
      embedded: projects.filter((p) => p.category === "embedded").length,
      iot: projects.filter((p) => p.category === "iot").length,
      ai: projects.filter((p) => p.category === "ai").length,
      web: projects.filter((p) => p.category === "web").length
    };
    document.querySelectorAll("[data-count-for]").forEach((el) => {
      const key = el.getAttribute("data-count-for");
      if (counts[key] !== undefined) el.textContent = String(counts[key]);
    });
    if (heroTotalCount) heroTotalCount.textContent = String(projects.length);
    if (metricProjectCount) metricProjectCount.textContent = String(projects.length);
    if (heroDemoCount) heroDemoCount.textContent = String(allDemos.length);
    if (navDemoCount) navDemoCount.textContent = String(allDemos.length);
    if (metricDemoCount) metricDemoCount.textContent = String(allDemos.length);
  }

  function renderFeatured() {
    featuredGrid.innerHTML = "";
    projects.filter((p) => p.featured).forEach((p) => {
      featuredGrid.appendChild(createProjectCard(p));
    });
  }

  function renderProjects() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = projects.filter((p) => {
      const catMatch = activeFilter === "all" || p.category === activeFilter;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [p.title, p.summary, p.highlight, p.context, p.categoryLabel, ...p.stack, ...p.deliverables]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    projectsGrid.innerHTML = "";
    filtered.forEach((p) => projectsGrid.appendChild(createProjectCard(p)));
    visibleCount.textContent = String(filtered.length);
    emptyState.hidden = filtered.length > 0;
    clearFiltersBtn.hidden = activeFilter === "all" && q === "";
  }

  // Demo Theater
  function selectDemo(idx, autoplay = false) {
    const visibleDemos = getVisibleDemos();
    if (!visibleDemos.length) return;
    activeDemoIndex = ((idx % visibleDemos.length) + visibleDemos.length) % visibleDemos.length;
    const d = visibleDemos[activeDemoIndex];
    theaterVideo.src = d.src;
    theaterVideo.poster = d.poster;
    theaterBadge.className = `dj-badge ${d.project.category}`;
    theaterBadge.textContent = d.project.categoryLabel;
    theaterCounter.textContent = `${activeDemoIndex + 1} / ${visibleDemos.length}`;
    theaterTitle.textContent = d.title || d.project.title;
    theaterDesc.textContent = d.caption;
    theaterTags.innerHTML = d.project.stack
      .slice(0, 5)
      .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
      .join("");
    theaterProjectBtn.onclick = () => openProjectModal(d.project);

    demoStrip.querySelectorAll(".demo-thumb-card").forEach((el, i) => {
      el.classList.toggle("active", i === activeDemoIndex);
    });

    if (autoplay) {
      theaterVideo.play().catch(() => {});
    }
  }

  function renderDemos() {
    const visibleDemos = getVisibleDemos();
    if (demoVisibleCount) demoVisibleCount.textContent = String(visibleDemos.length);
    if (!visibleDemos.length || !demoStrip) return;

    demoStrip.innerHTML = "";
    visibleDemos.forEach((d, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `demo-thumb-card${idx === 0 ? " active" : ""}`;
      btn.innerHTML = `
        <div class="demo-thumb-media">
          <img src="${escapeHtml(d.poster)}" alt="${escapeHtml(d.caption)}" loading="lazy" />
          <span class="demo-play-pill">▶</span>
        </div>
        <div class="demo-thumb-body">
          <strong>${escapeHtml(d.title || d.project.title)}</strong>
          <small>${escapeHtml(d.project.categoryLabel)}</small>
        </div>
      `;
      btn.addEventListener("click", () => selectDemo(idx, true));
      demoStrip.appendChild(btn);
    });
    selectDemo(0, false);
  }

  demoFilterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      activeDemoFilter = pill.getAttribute("data-demo-filter") || "all";
      demoFilterPills.forEach((p) => p.classList.toggle("active", p === pill));
      renderDemos();
    });
  });

  prevDemoBtn?.addEventListener("click", () => selectDemo(activeDemoIndex - 1, true));
  nextDemoBtn?.addEventListener("click", () => selectDemo(activeDemoIndex + 1, true));

  function setFilter(cat) {
    activeFilter = cat;
    filterPills.forEach((pill) => {
      pill.classList.toggle("active", pill.getAttribute("data-filter") === cat);
    });
    renderProjects();
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => setFilter(pill.getAttribute("data-filter")));
  });

  domainJumps.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-filter");
      setFilter(cat);
      document.getElementById("projets")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  skillChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const skill = chip.getAttribute("data-skill") || "";
      setFilter("all");
      searchQuery = skill;
      searchInput.value = skill;
      renderProjects();
      document.getElementById("projets")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  searchInput?.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProjects();
  });

  function resetAllFilters() {
    activeFilter = "all";
    searchQuery = "";
    searchInput.value = "";
    setFilter("all");
  }
  clearFiltersBtn?.addEventListener("click", resetAllFilters);
  resetEmptyBtn?.addEventListener("click", resetAllFilters);

  // Modal & Lightbox
  function openProjectModal(project) {
    theaterVideo?.pause();
    const archHtml = project.architecture
      .map((step, i) => `<span>${escapeHtml(step)}</span>${i < project.architecture.length - 1 ? '<span class="arch-arrow">→</span>' : ""}`)
      .join("");

    const deliverablesHtml = project.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join("");
    const tagsHtml = project.stack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");

    const videosHtml =
      project.videos && project.videos.length > 0
        ? `
          <div class="modal-section">
            <h4>Démonstrations vidéo</h4>
            <div class="modal-video-grid">
              ${project.videos
                .map(
                  (v) => `
                  <figure class="modal-video-card" style="margin:0;">
                    <video controls playsinline preload="metadata" poster="${escapeHtml(v.poster || "")}">
                      <source src="${escapeHtml(v.src)}" type="video/mp4" />
                    </video>
                    <figcaption>${escapeHtml(v.caption)}</figcaption>
                  </figure>`
                )
                .join("")}
            </div>
          </div>`
        : "";

    const galleryHtml =
      project.images && project.images.length > 0
        ? `
          <div class="modal-section">
            <h4>Captures &amp; Résultats (${project.images.length})</h4>
            <div class="modal-gallery">
              ${project.images
                .map(
                  (img) => `
                  <figure class="gallery-item" data-src="${escapeHtml(img.src)}" data-caption="${escapeHtml(img.caption)}">
                    <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption)}" />
                    <figcaption>${escapeHtml(img.caption)}</figcaption>
                  </figure>`
                )
                .join("")}
            </div>
          </div>`
        : "";

    modalContent.innerHTML = `
      <div class="modal-head">
        <span class="dj-badge ${project.category}">${escapeHtml(project.categoryLabel)}</span>
        <span class="mono" style="margin-left:0.5rem; font-size:0.78rem; color:var(--text-muted);">${escapeHtml(project.year)} · ${escapeHtml(project.context)}</span>
        <h2 id="modalTitle">${escapeHtml(project.title)}</h2>
        <p class="modal-meta">${escapeHtml(project.summary)}</p>
        <div style="margin-top:0.8rem;">
          <span class="card-highlight">${escapeHtml(project.highlight)}</span>
        </div>
      </div>

      ${videosHtml}

      <div class="modal-section">
        <h4>Architecture &amp; Flux Système</h4>
        <div class="arch-flow">${archHtml}</div>
      </div>

      <div class="modal-section">
        <h4>Livrables &amp; Points Clés</h4>
        <ul style="margin:0; padding-left:1.2rem; color:var(--text-muted); font-size:0.92rem;">${deliverablesHtml}</ul>
      </div>

      ${galleryHtml}

      <div class="modal-section">
        <h4>Technologies</h4>
        <div class="tag-row">${tagsHtml}</div>
      </div>
    `;

    modalContent.querySelectorAll(".gallery-item").forEach((item) => {
      item.addEventListener("click", () => {
        lightboxImg.src = item.getAttribute("data-src");
        lightboxImg.alt = item.getAttribute("data-caption");
        lightboxCaption.textContent = item.getAttribute("data-caption");
        lightbox.removeAttribute("hidden");
      });
    });

    modal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    modalContent.querySelectorAll("video").forEach((v) => v.pause());
    modal.setAttribute("hidden", "");
    document.body.style.overflow = "";
  }
  function closeLightbox() {
    lightbox.setAttribute("hidden", "");
  }

  modalClose?.addEventListener("click", closeProjectModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });
  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!lightbox.hasAttribute("hidden")) closeLightbox();
      else if (!modal.hasAttribute("hidden")) closeProjectModal();
    }
  });

  // Init
  updateCategoryCounts();
  renderFeatured();
  renderDemos();
  renderProjects();
})();
