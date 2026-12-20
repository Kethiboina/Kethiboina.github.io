(() => {
  "use strict";

  const STORAGE_KEY = "sunil_kethiboina_resume_v1";
  const THEME_KEY = "sunil_kethiboina_theme";
  const STYLE_KEY = "sunil_kethiboina_style";
  const VALID_STYLES = new Set(["editorial", "dark", "glass", "corporate"]);

  const ICONS = {
    location: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
    mail: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
    phone: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
    link: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
    arrow: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`,
    shield: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`,
    layers: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>`,
    plug: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22v-5"></path><path d="M9 8V2"></path><path d="M15 8V2"></path><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"></path></svg>`,
    code: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`
  };

  const CATEGORY_FILTERS = [
    { id: "all", label: "All Capabilities" },
    { id: "platform", label: "Platform & Governance" },
    { id: "flow", label: "Flow & Components" },
    { id: "connectors", label: "Connectors & Messaging" },
    { id: "design", label: "API Design & Transform" }
  ];

  const CATEGORY_ICON = {
    platform: ICONS.shield,
    flow: ICONS.layers,
    connectors: ICONS.plug,
    design: ICONS.code
  };

  const state = {
    data: loadData(),
    activeCategory: "all",
    activeStageId: "gateway",
    highlightedCapIds: new Set(),
    skillQuery: "",
    view: "profile"
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.profile && Array.isArray(parsed.summary)) {
          if (!Array.isArray(parsed.experience)) parsed.experience = [];
          return parsed;
        }
      }
    } catch {
      // Ignore storage errors and fall back to default PDF resume data
    }
    return clone(window.DEFAULT_RESUME_DATA);
  }

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
    } catch {
      // Ignore quota errors
    }
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function getInitials(name) {
    const parts = String(name || "SK").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "SK";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function sanitizeUrl(url) {
    const trimmed = String(url || "").trim();
    if (!trimmed) return "";
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
    } catch {
      return "";
    }
    return "";
  }

  function showToast(message) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    region.innerHTML = "";
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    region.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 2400);
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }
      showToast(`${label} copied to clipboard`);
    } catch {
      showToast(`Could not copy ${label}`);
    }
  }

  /* ==========================================================================
     Theme, Visual Style Presets & View Switching
     ========================================================================== */
  function initTheme() {
    let style = "editorial";
    try {
      const storedStyle = localStorage.getItem(STYLE_KEY);
      if (storedStyle && VALID_STYLES.has(storedStyle)) {
        style = storedStyle;
      } else {
        const storedTheme = localStorage.getItem(THEME_KEY);
        if (storedTheme === "dark") {
          style = "dark";
        } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
          style = "dark";
        }
      }
    } catch {
      // Fallback to editorial light
    }
    applyStyle(style);
  }

  function applyStyle(style) {
    const safeStyle = VALID_STYLES.has(style) ? style : "editorial";
    const theme = safeStyle === "dark" || safeStyle === "glass" ? "dark" : "light";
    document.documentElement.setAttribute("data-style", safeStyle);
    document.documentElement.setAttribute("data-theme", theme);

    const select = document.getElementById("style-select");
    if (select && select.value !== safeStyle) {
      select.value = safeStyle;
    }

    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      const next = theme === "dark" ? "light" : "dark";
      btn.setAttribute("aria-label", `Switch to ${next} theme`);
      btn.setAttribute("title", `Switch to ${next} theme`);
    }

    try {
      localStorage.setItem(STYLE_KEY, safeStyle);
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore
    }
  }

  function applyTheme(theme) {
    applyStyle(theme === "dark" ? "dark" : "editorial");
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll(".section .section-header, .cap-card, .project-card, .edu-card, .cert-spotlight");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    targets.forEach((el) => el.classList.add("reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    targets.forEach((el) => observer.observe(el));
  }

  function setView(view) {
    state.view = view === "resume" ? "resume" : "profile";
    document.body.setAttribute("data-view", state.view);
    document.querySelectorAll(".view-btn[data-set-view]").forEach((btn) => {
      const active = btn.getAttribute("data-set-view") === state.view;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    window.scrollTo({ top: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }

  /* ==========================================================================
     Renderers
     ========================================================================== */
  function renderHeroAndMeta() {
    const { profile, certification, summary, projects, skillGroups } = state.data;
    const initials = getInitials(profile.name);

    document.title = `${profile.name} — ${profile.title}`;
    document.getElementById("brand-initials").textContent = initials;
    document.getElementById("brand-name").textContent = profile.name;
    document.getElementById("hero-availability").textContent = profile.availability || "Available for opportunities";
    document.getElementById("hero-name").textContent = profile.name;
    document.getElementById("hero-title").textContent = profile.title;
    document.getElementById("hero-headline").textContent = profile.headline || "API Development · Integration · Mule Runtime 4.x";
    document.getElementById("hero-bio").textContent = profile.bio;
    document.getElementById("hero-email-cta").setAttribute("href", `mailto:${profile.email}`);
    document.getElementById("hero-cert-name").textContent = certification.name;
    document.getElementById("hero-cert-issuer").textContent = certification.issuer;
    document.getElementById("footer-location-line").textContent = `Based in ${profile.location} · Open to connect via email or phone.`;
    document.getElementById("footer-copyright").textContent = `© 2026 ${profile.name} · ${profile.title}`;

    // Contact chips with one-click copy
    const contactsEl = document.getElementById("hero-contacts");
    const linkedin = sanitizeUrl(profile.linkedin);
    const github = sanitizeUrl(profile.github);

    let chipsHtml = `
      <span class="contact-chip">${ICONS.location}<span>${escapeHtml(profile.location)}</span></span>
      <button type="button" class="contact-chip" data-copy="${escapeHtml(profile.email)}" data-copy-label="Email">
        ${ICONS.mail}<span>${escapeHtml(profile.email)}</span><span class="chip-copy-hint">Copy</span>
      </button>
      <button type="button" class="contact-chip" data-copy="${escapeHtml(profile.phone)}" data-copy-label="Phone number">
        ${ICONS.phone}<span>${escapeHtml(profile.phone)}</span><span class="chip-copy-hint">Copy</span>
      </button>
    `;

    if (linkedin) {
      chipsHtml += `<a class="contact-chip" href="${escapeHtml(linkedin)}" target="_blank" rel="noopener noreferrer">${ICONS.link}<span>LinkedIn</span></a>`;
    }
    if (github) {
      chipsHtml += `<a class="contact-chip" href="${escapeHtml(github)}" target="_blank" rel="noopener noreferrer">${ICONS.link}<span>GitHub</span></a>`;
    }
    contactsEl.innerHTML = chipsHtml;

    // Snapshot metrics derived accurately from resume data
    const totalSkills = skillGroups.reduce((acc, g) => acc + g.items.length, 0);
    document.getElementById("snapshot-metrics").innerHTML = `
      <div class="metric-box">
        <span class="metric-value">${summary.length}</span>
        <span class="metric-label">Core Areas</span>
      </div>
      <div class="metric-box">
        <span class="metric-value">${totalSkills}</span>
        <span class="metric-label">Tech &amp; Tools</span>
      </div>
      <div class="metric-box">
        <span class="metric-value">${projects.length}</span>
        <span class="metric-label">POC APIs</span>
      </div>
    `;

    // Contact band actions
    document.getElementById("contact-band-actions").innerHTML = `
      <a class="btn btn-primary" href="mailto:${encodeURIComponent(profile.email)}">${ICONS.mail}<span>${escapeHtml(profile.email)}</span></a>
      <button type="button" class="btn btn-secondary" data-copy="${escapeHtml(profile.phone)}" data-copy-label="Phone number">${ICONS.phone}<span>${escapeHtml(profile.phone)}</span></button>
    `;
  }

  function renderCapabilities() {
    const filterBar = document.getElementById("capability-filters");
    const grid = document.getElementById("capabilities-grid");
    const items = state.data.summary;

    filterBar.innerHTML = CATEGORY_FILTERS.map((f) => {
      const count = f.id === "all" ? items.length : items.filter((item) => item.category === f.id).length;
      const active = state.activeCategory === f.id;
      return `
        <button type="button" class="filter-pill ${active ? "active" : ""}" data-category="${f.id}" aria-pressed="${active}">
          ${escapeHtml(f.label)} (${count})
        </button>
      `;
    }).join("");

    const filtered = state.activeCategory === "all"
      ? items
      : items.filter((item) => item.category === state.activeCategory);

    grid.innerHTML = filtered.map((item) => {
      const icon = CATEGORY_ICON[item.category] || ICONS.layers;
      const highlighted = state.highlightedCapIds.has(item.id);
      return `
        <article class="cap-card ${highlighted ? "is-highlighted" : ""}" data-cap-id="${escapeHtml(item.id)}">
          <div class="cap-icon">${icon}</div>
          <div class="cap-content">
            <div class="cap-meta">
              <h3>${escapeHtml(item.title)}</h3>
              <span class="cap-tag">${escapeHtml(item.categoryLabel)}</span>
            </div>
            <p>${escapeHtml(item.description)}</p>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderArchitecture() {
    const stages = state.data.architectureStages;
    const pipelineEl = document.getElementById("arch-pipeline");
    const detailEl = document.getElementById("arch-detail");

    const active = stages.find((s) => s.id === state.activeStageId) || stages[0];
    state.activeStageId = active.id;

    pipelineEl.innerHTML = stages.map((stage) => {
      const isActive = stage.id === active.id;
      return `
        <button
          type="button"
          class="arch-step ${isActive ? "active" : ""}"
          role="tab"
          aria-selected="${isActive}"
          data-stage-id="${escapeHtml(stage.id)}"
        >
          <span class="arch-step-num">${escapeHtml(stage.step)}</span>
          <span class="arch-step-title">${escapeHtml(stage.title)}</span>
          <span class="arch-step-sub">${escapeHtml(stage.subtitle)}</span>
        </button>
      `;
    }).join("");

    detailEl.innerHTML = `
      <div>
        <span class="micro-label">Stage ${escapeHtml(active.step)} · ${escapeHtml(active.subtitle)}</span>
        <h3>${escapeHtml(active.title)}</h3>
        <p>${escapeHtml(active.detail)}</p>
      </div>
      <div class="arch-detail-tags">
        ${active.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
      </div>
    `;
  }

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    const emptyEl = document.getElementById("skills-empty");
    const clearBtn = document.getElementById("skill-search-clear");
    const q = state.skillQuery.trim().toLowerCase();

    clearBtn.hidden = q.length === 0;

    const groups = state.data.skillGroups
      .map((group) => {
        if (!q) {
          return { ...group, matchedItems: group.items, isMatch: false };
        }
        const categoryMatches = group.category.toLowerCase().includes(q);
        const matchedItems = categoryMatches
          ? group.items
          : group.items.filter((item) => item.toLowerCase().includes(q));
        return { ...group, matchedItems, isMatch: true };
      })
      .filter((group) => group.matchedItems.length > 0);

    if (groups.length === 0) {
      grid.innerHTML = "";
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    grid.innerHTML = groups.map((group) => `
      <div class="skill-group">
        <div class="skill-group-header">
          <h3>${escapeHtml(group.category)}</h3>
          <span class="skill-count">${group.matchedItems.length}</span>
        </div>
        <div class="skill-chips">
          ${group.matchedItems.map((item) => {
            const highlight = q && item.toLowerCase().includes(q);
            return `<span class="skill-chip ${highlight ? "match" : ""}">${escapeHtml(item)}</span>`;
          }).join("")}
        </div>
      </div>
    `).join("");
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    grid.innerHTML = state.data.projects.map((proj) => `
      <article class="project-card">
        <div class="project-top">
          <span class="project-badge">${escapeHtml(proj.type || "Project")}</span>
        </div>
        <h3>${escapeHtml(proj.title)}</h3>
        <p>${escapeHtml(proj.summary)}</p>
        <div class="project-tags">
          ${(proj.tags || []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
        </div>
        <div class="project-footer">
          <button type="button" class="project-inspect-btn" data-project-id="${escapeHtml(proj.id)}">
            <span>Inspect POC Flow</span>
            ${ICONS.arrow}
          </button>
        </div>
      </article>
    `).join("");
  }

  function renderEducationAndCert() {
    const eduList = document.getElementById("education-list");
    eduList.innerHTML = state.data.education.map((edu) => `
      <article class="edu-card">
        <div class="edu-monogram">${escapeHtml(edu.short || "EDU")}</div>
        <div>
          <h3>${escapeHtml(edu.degree)}</h3>
          <p class="edu-inst">${escapeHtml(edu.institution)}</p>
          <p class="edu-focus">${escapeHtml(edu.focus || "")}</p>
        </div>
      </article>
    `).join("");

    const cert = state.data.certification;
    document.getElementById("cert-spotlight").innerHTML = `
      <div>
        <span class="micro-label">Official Certification</span>
        <h3>${escapeHtml(cert.name)}</h3>
      </div>
      <ul>
        ${(cert.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>
      <div class="cert-spotlight-footer">
        <span>${escapeHtml(cert.issuer)}</span>
        <strong>${escapeHtml(cert.version)}</strong>
      </div>
    `;
  }

  function renderExperience() {
    const list = state.data.experience || [];
    const section = document.getElementById("experience");
    const navLink = document.getElementById("nav-experience");
    const container = document.getElementById("experience-list");

    const hasItems = list.length > 0;
    section.hidden = !hasItems;
    navLink.hidden = !hasItems;
    if (!hasItems) {
      container.innerHTML = "";
      return;
    }

    container.innerHTML = list.map((exp) => {
      const meta = [exp.period, exp.location].filter(Boolean).join(" · ");
      const bullets = Array.isArray(exp.highlights) ? exp.highlights.filter(Boolean) : [];
      return `
        <article class="exp-card">
          <div class="exp-card-header">
            <div>
              <h3>${escapeHtml(exp.role)}</h3>
              <p class="exp-company">${escapeHtml(exp.company)}</p>
            </div>
            ${meta ? `<span class="exp-meta">${escapeHtml(meta)}</span>` : ""}
          </div>
          ${bullets.length ? `
            <ul class="exp-highlights">
              ${bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
          ` : ""}
        </article>
      `;
    }).join("");
  }

  function renderClassicResume() {
    const { profile, summary, skillGroups, education, certification, projects } = state.data;
    const experience = state.data.experience || [];
    const classicSkillOrder = ["languages", "databases", "ides", "servers", "integration", "web"];
    const classicSkills = classicSkillOrder
      .map((id) => skillGroups.find((g) => g.id === id))
      .filter(Boolean);

    const badgeSvg = `
      <svg viewBox="0 0 120 136" role="img" aria-label="MuleSoft Certified Developer Level 1 badge">
        <defs>
          <linearGradient id="mcdPrintGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1E1B4B" />
            <stop offset="100%" stop-color="#1D4ED8" />
          </linearGradient>
        </defs>
        <polygon points="60,4 114,34 114,102 60,132 6,102 6,34" fill="url(#mcdPrintGrad)" stroke="#1E1B4B" stroke-width="2" />
        <circle cx="60" cy="30" r="10.5" fill="#FFFFFF" />
        <text x="60" y="34" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="11.5" font-weight="800" fill="#1D4ED8">M</text>
        <text x="60" y="59" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="12" font-weight="800" fill="#FFFFFF">CERTIFIED</text>
        <text x="60" y="82" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="600" fill="#FFFFFF">MuleSoft</text>
        <text x="60" y="96" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="600" fill="#FFFFFF">Developer</text>
        <text x="60" y="114" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="8.5" font-weight="700" fill="#E0F2FE">LEVEL 1</text>
      </svg>
    `;

    const extraLinks = [];
    const li = sanitizeUrl(profile.linkedin);
    const gh = sanitizeUrl(profile.github);
    if (li) extraLinks.push(`<strong>LinkedIn:</strong> <a href="${escapeHtml(li)}">${escapeHtml(li)}</a>`);
    if (gh) extraLinks.push(`<strong>GitHub:</strong> <a href="${escapeHtml(gh)}">${escapeHtml(gh)}</a>`);

    document.getElementById("resume-sheet").innerHTML = `
      <header class="rs-header">
        <div class="rs-badge">${badgeSvg}</div>
        <div class="rs-title-block">
          <h1>${escapeHtml(profile.name)}</h1>
          <p>${escapeHtml(profile.title)}</p>
        </div>
        <div class="rs-spacer" aria-hidden="true"></div>
      </header>

      <div class="rs-meta">
        <div>
          <div><strong>Location:</strong> ${escapeHtml(profile.location)}</div>
          <div><strong>Email:</strong> ${escapeHtml(profile.email)}</div>
          ${extraLinks.map((line) => `<div>${line}</div>`).join("")}
        </div>
        <div class="rs-meta-right">
          <div><strong>Phone:</strong> ${escapeHtml(profile.phone)}</div>
        </div>
      </div>

      <section class="rs-section">
        <h2>Profile Summary</h2>
        <ul class="rs-list">
          ${summary.map((s) => `<li><strong>${escapeHtml(s.title)}:</strong> ${escapeHtml(s.description)}</li>`).join("")}
        </ul>
      </section>

      ${experience.length ? `
      <section class="rs-section">
        <h2>Experience</h2>
        ${experience.map((exp) => `
          <div class="rs-exp-item">
            <div class="rs-exp-head">
              <span>${escapeHtml(exp.role)} — ${escapeHtml(exp.company)}</span>
              <span>${escapeHtml([exp.period, exp.location].filter(Boolean).join(" · "))}</span>
            </div>
            ${Array.isArray(exp.highlights) && exp.highlights.length ? `
              <ul class="rs-list">
                ${exp.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
              </ul>
            ` : ""}
          </div>
        `).join("")}
      </section>
      ` : ""}

      <section class="rs-section">
        <h2>Technical Skills</h2>
        <ul class="rs-skills-grid">
          ${classicSkills.map((g) => `<li><strong>${escapeHtml(g.category)}:</strong> ${escapeHtml(g.items.join(", "))}</li>`).join("")}
        </ul>
      </section>

      <section class="rs-section">
        <h2>Education</h2>
        <ul class="rs-list">
          ${education.map((e) => `<li><strong>${escapeHtml(e.degree)}:</strong> ${escapeHtml(e.institution)}</li>`).join("")}
        </ul>
      </section>

      <section class="rs-section">
        <h2>Certification</h2>
        <ul class="rs-list">
          <li><strong>${escapeHtml(certification.name)}</strong></li>
        </ul>
      </section>

      <section class="rs-section">
        <h2>Projects</h2>
        <ul class="rs-list">
          ${projects.map((p) => `<li><strong>${escapeHtml(p.title)}:</strong> ${escapeHtml(p.summary)}</li>`).join("")}
        </ul>
      </section>
    `;
  }

  const CATEGORY_LABELS = {
    platform: "Platform & Governance",
    flow: "Flow & Components",
    connectors: "Connectors & Messaging",
    design: "API Design & Transform"
  };

  function setEditorTab(tabName) {
    document.querySelectorAll(".editor-tab[data-editor-tab]").forEach((btn) => {
      const active = btn.getAttribute("data-editor-tab") === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".editor-pane[data-editor-pane]").forEach((pane) => {
      pane.hidden = pane.getAttribute("data-editor-pane") !== tabName;
    });
  }

  function renderEditLists() {
    const sumListEl = document.getElementById("edit-summary-list");
    const expListEl = document.getElementById("edit-exp-list");
    const skillsListEl = document.getElementById("edit-skills-list");
    const projListEl = document.getElementById("edit-proj-list");
    const eduListEl = document.getElementById("edit-edu-list");
    if (!expListEl || !projListEl) return;

    if (sumListEl) {
      sumListEl.innerHTML = (state.data.summary || []).map((s) => `
        <div class="edit-item-row">
          <span><strong>${escapeHtml(s.title)}</strong></span>
          <button type="button" class="edit-remove-btn" data-remove-summary="${escapeHtml(s.id)}">Remove</button>
        </div>
      `).join("");
    }

    const exps = state.data.experience || [];
    expListEl.innerHTML = exps.map((exp) => `
      <div class="edit-item-row">
        <span><strong>${escapeHtml(exp.role)}</strong> — ${escapeHtml(exp.company)}</span>
        <button type="button" class="edit-remove-btn" data-remove-exp="${escapeHtml(exp.id)}">Remove</button>
      </div>
    `).join("");

    if (skillsListEl) {
      skillsListEl.innerHTML = (state.data.skillGroups || []).map((group) => `
        <div class="edit-skill-group">
          <div class="edit-skill-group-head">
            <span>${escapeHtml(group.category)}</span>
            <button type="button" class="edit-remove-btn" data-remove-skill-group="${escapeHtml(group.id)}">Remove</button>
          </div>
          <textarea rows="2" data-skill-group-input="${escapeHtml(group.id)}" aria-label="${escapeHtml(group.category)} skills">${escapeHtml((group.items || []).join(", "))}</textarea>
        </div>
      `).join("");
    }

    projListEl.innerHTML = (state.data.projects || []).map((proj) => `
      <div class="edit-item-row">
        <span>${escapeHtml(proj.title)}</span>
        <button type="button" class="edit-remove-btn" data-remove-proj="${escapeHtml(proj.id)}">Remove</button>
      </div>
    `).join("");

    if (eduListEl) {
      eduListEl.innerHTML = (state.data.education || []).map((edu) => `
        <div class="edit-item-row">
          <span><strong>${escapeHtml(edu.short || "EDU")}</strong> — ${escapeHtml(edu.degree)}</span>
          <button type="button" class="edit-remove-btn" data-remove-edu="${escapeHtml(edu.id)}">Remove</button>
        </div>
      `).join("");
    }
  }

  function renderAll() {
    renderHeroAndMeta();
    renderExperience();
    renderCapabilities();
    renderArchitecture();
    renderSkills();
    renderProjects();
    renderEducationAndCert();
    renderClassicResume();
    renderEditLists();
  }

  /* ==========================================================================
     Project Modal & Profile Editor Drawer
     ========================================================================== */
  function openProjectModal(projectId) {
    const project = state.data.projects.find((p) => p.id === projectId);
    if (!project) return;

    document.getElementById("project-modal-type").textContent = project.type || "Project";
    document.getElementById("project-modal-title").textContent = project.title;

    const steps = project.flowSteps || [
      { label: "Overview", desc: project.summary }
    ];

    document.getElementById("project-modal-body").innerHTML = `
      <p class="modal-summary">${escapeHtml(project.summary)}</p>
      <p class="flow-disclaimer">Conceptual Mule 4 flow outline based on the resume summary and listed technologies.</p>
      <div class="flow-steps">
        ${steps.map((step, i) => `
          <div class="flow-step-item">
            <span class="flow-step-idx">${i + 1}</span>
            <div>
              <strong>${escapeHtml(step.label)}</strong>
              <span>${escapeHtml(step.desc)}</span>
            </div>
          </div>
        `).join("")}
      </div>
      <div class="project-tags">
        ${(project.tags || []).map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
      </div>
    `;

    document.getElementById("project-modal").hidden = false;
    document.getElementById("project-modal-close").focus();
  }

  function closeProjectModal() {
    document.getElementById("project-modal").hidden = true;
  }

  function openEditDrawer() {
    const { profile, certification } = state.data;
    document.getElementById("f-name").value = profile.name || "";
    document.getElementById("f-title").value = profile.title || "";
    document.getElementById("f-location").value = profile.location || "";
    document.getElementById("f-email").value = profile.email || "";
    document.getElementById("f-phone").value = profile.phone || "";
    document.getElementById("f-headline").value = profile.headline || "";
    document.getElementById("f-availability").value = profile.availability || "";
    document.getElementById("f-bio").value = profile.bio || "";
    document.getElementById("f-linkedin").value = profile.linkedin || "";
    document.getElementById("f-github").value = profile.github || "";
    document.getElementById("f-cert-name").value = certification.name || "";
    document.getElementById("f-cert-issuer").value = certification.issuer || "";
    document.getElementById("f-cert-version").value = certification.version || "";
    document.getElementById("f-cert-highlights").value = (certification.highlights || []).join("\n");
    renderEditLists();
    setEditorTab("profile");
    document.getElementById("edit-drawer").hidden = false;
    document.getElementById("f-name").focus();
  }

  function closeEditDrawer() {
    document.getElementById("edit-drawer").hidden = true;
  }

  function downloadDataJs() {
    const header = `/**\n * Updated resume data for ${state.data.profile.name}.\n * Replace data.js in your GitHub repository to publish changes live.\n */\n`;
    const body = `window.DEFAULT_RESUME_DATA = ${JSON.stringify(state.data, null, 2)};\n`;
    const blob = new Blob([header + body], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "data.js";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded updated data.js");
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(state.data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${state.data.profile.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-resume.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("Resume JSON exported");
  }

  /* ==========================================================================
     Event Delegation & Wiring
     ========================================================================== */
  function bindEvents() {
    document.addEventListener("click", (event) => {
      const target = event.target;

      // View switcher
      const viewTrigger = target.closest("[data-set-view]");
      if (viewTrigger) {
        setView(viewTrigger.getAttribute("data-set-view"));
        return;
      }

      // Copy buttons
      const copyBtn = target.closest("[data-copy]");
      if (copyBtn) {
        copyText(copyBtn.getAttribute("data-copy"), copyBtn.getAttribute("data-copy-label") || "Value");
        return;
      }

      // Capability category filters
      const filterBtn = target.closest("[data-category]");
      if (filterBtn) {
        state.activeCategory = filterBtn.getAttribute("data-category");
        state.highlightedCapIds.clear();
        renderCapabilities();
        return;
      }

      // Architecture stage selector
      const stageBtn = target.closest("[data-stage-id]");
      if (stageBtn) {
        const id = stageBtn.getAttribute("data-stage-id");
        state.activeStageId = id;
        const stage = state.data.architectureStages.find((s) => s.id === id);
        state.highlightedCapIds = new Set(stage ? stage.relatedIds : []);
        renderArchitecture();
        renderCapabilities();
        return;
      }

      // Project inspect modal
      const projBtn = target.closest("[data-project-id]");
      if (projBtn) {
        openProjectModal(projBtn.getAttribute("data-project-id"));
        return;
      }

      // Editor drawer tabs
      const editorTabBtn = target.closest("[data-editor-tab]");
      if (editorTabBtn) {
        setEditorTab(editorTabBtn.getAttribute("data-editor-tab"));
        return;
      }

      // Remove summary / experience / skill group / project / education in editor
      const remSum = target.closest("[data-remove-summary]");
      if (remSum) {
        const id = remSum.getAttribute("data-remove-summary");
        state.data.summary = (state.data.summary || []).filter((s) => s.id !== id);
        saveData();
        renderAll();
        showToast("Summary point removed");
        return;
      }

      const remExp = target.closest("[data-remove-exp]");
      if (remExp) {
        const id = remExp.getAttribute("data-remove-exp");
        state.data.experience = (state.data.experience || []).filter((e) => e.id !== id);
        saveData();
        renderAll();
        showToast("Experience entry removed");
        return;
      }

      const remSkillGroup = target.closest("[data-remove-skill-group]");
      if (remSkillGroup) {
        const id = remSkillGroup.getAttribute("data-remove-skill-group");
        state.data.skillGroups = (state.data.skillGroups || []).filter((g) => g.id !== id);
        saveData();
        renderAll();
        showToast("Skill category removed");
        return;
      }

      const remProj = target.closest("[data-remove-proj]");
      if (remProj) {
        const id = remProj.getAttribute("data-remove-proj");
        state.data.projects = (state.data.projects || []).filter((p) => p.id !== id);
        saveData();
        renderAll();
        showToast("Project removed");
        return;
      }

      const remEdu = target.closest("[data-remove-edu]");
      if (remEdu) {
        const id = remEdu.getAttribute("data-remove-edu");
        state.data.education = (state.data.education || []).filter((ed) => ed.id !== id);
        saveData();
        renderAll();
        showToast("Education entry removed");
        return;
      }
    });

    // Theme toggle & Visual Style switcher
    document.getElementById("theme-toggle-btn").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });

    const styleSelect = document.getElementById("style-select");
    if (styleSelect) {
      styleSelect.addEventListener("change", () => {
        applyStyle(styleSelect.value);
        const label = styleSelect.options[styleSelect.selectedIndex]?.textContent || styleSelect.value;
        showToast(`Style switched to ${label}`);
      });
    }

    // Print buttons
    const handlePrint = () => {
      renderClassicResume();
      window.print();
    };
    document.getElementById("print-btn").addEventListener("click", handlePrint);
    document.getElementById("resume-print-btn").addEventListener("click", handlePrint);

    // Export JSON, Download data.js, Import JSON
    document.getElementById("download-json-btn").addEventListener("click", exportJson);
    document.getElementById("download-datajs-btn").addEventListener("click", downloadDataJs);

    const importBtn = document.getElementById("import-json-btn");
    const importInput = document.getElementById("import-json-input");
    importBtn.addEventListener("click", () => importInput.click());
    importInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || !parsed.profile || !Array.isArray(parsed.summary)) {
            showToast("Invalid resume JSON file");
            return;
          }
          if (!Array.isArray(parsed.experience)) parsed.experience = [];
          state.data = parsed;
          saveData();
          renderAll();
          openEditDrawer();
          showToast("Resume JSON imported");
        } catch {
          showToast("Could not read JSON file");
        }
      };
      reader.readAsText(file);
      importInput.value = "";
    });

    // Skill search
    const searchInput = document.getElementById("skill-search");
    searchInput.addEventListener("input", () => {
      state.skillQuery = searchInput.value;
      renderSkills();
    });
    document.getElementById("skill-search-clear").addEventListener("click", () => {
      searchInput.value = "";
      state.skillQuery = "";
      renderSkills();
      searchInput.focus();
    });

    // Project modal close
    document.getElementById("project-modal-close").addEventListener("click", closeProjectModal);
    document.getElementById("project-modal").addEventListener("click", (e) => {
      if (e.target.id === "project-modal") closeProjectModal();
    });

    // Profile editor open/close
    document.getElementById("edit-open-btn").addEventListener("click", openEditDrawer);
    document.getElementById("footer-edit-btn").addEventListener("click", openEditDrawer);
    document.getElementById("edit-close-btn").addEventListener("click", closeEditDrawer);
    document.getElementById("edit-drawer").addEventListener("click", (e) => {
      if (e.target.id === "edit-drawer") closeEditDrawer();
    });

    // Save all profile, skill edits & certification changes
    document.getElementById("edit-profile-form").addEventListener("submit", (e) => {
      e.preventDefault();
      state.data.profile.name = document.getElementById("f-name").value.trim() || state.data.profile.name;
      state.data.profile.title = document.getElementById("f-title").value.trim() || state.data.profile.title;
      state.data.profile.location = document.getElementById("f-location").value.trim();
      state.data.profile.email = document.getElementById("f-email").value.trim();
      state.data.profile.phone = document.getElementById("f-phone").value.trim();
      state.data.profile.headline = document.getElementById("f-headline").value.trim();
      state.data.profile.availability = document.getElementById("f-availability").value.trim();
      state.data.profile.bio = document.getElementById("f-bio").value.trim();
      state.data.profile.linkedin = document.getElementById("f-linkedin").value.trim();
      state.data.profile.github = document.getElementById("f-github").value.trim();

      // Save Certification edits
      state.data.certification.name = document.getElementById("f-cert-name").value.trim() || state.data.certification.name;
      state.data.certification.issuer = document.getElementById("f-cert-issuer").value.trim();
      state.data.certification.version = document.getElementById("f-cert-version").value.trim();
      state.data.certification.highlights = document.getElementById("f-cert-highlights").value
        .split("\n")
        .map((line) => line.replace(/^[-•*]\s*/, "").trim())
        .filter(Boolean);

      // Save inline Technical Skill edits
      document.querySelectorAll("[data-skill-group-input]").forEach((textarea) => {
        const groupId = textarea.getAttribute("data-skill-group-input");
        const group = (state.data.skillGroups || []).find((g) => g.id === groupId);
        if (group) {
          group.items = textarea.value.split(",").map((s) => s.trim()).filter(Boolean);
        }
      });

      saveData();
      renderAll();
      closeEditDrawer();
      showToast("All resume changes saved");
    });

    // Add new Profile Summary point
    document.getElementById("add-summary-btn").addEventListener("click", () => {
      const titleEl = document.getElementById("f-sum-title");
      const catEl = document.getElementById("f-sum-cat");
      const descEl = document.getElementById("f-sum-desc");
      const title = titleEl.value.trim();
      const description = descEl.value.trim();
      if (!title || !description) {
        showToast("Enter both a heading and description");
        return;
      }
      const category = catEl.value;
      state.data.summary.push({
        id: `sum-${Date.now()}`,
        title,
        category,
        categoryLabel: CATEGORY_LABELS[category] || "Platform & Governance",
        description
      });
      titleEl.value = "";
      descEl.value = "";
      saveData();
      renderAll();
      showToast(`Added "${title}"`);
    });

    // Add new Skill Category
    document.getElementById("add-skill-group-btn").addEventListener("click", () => {
      const catEl = document.getElementById("f-skill-cat");
      const itemsEl = document.getElementById("f-skill-items");
      const category = catEl.value.trim();
      const items = itemsEl.value.split(",").map((s) => s.trim()).filter(Boolean);
      if (!category || items.length === 0) {
        showToast("Enter a category name and at least one skill");
        return;
      }
      state.data.skillGroups.push({
        id: `sg-${Date.now()}`,
        category,
        items
      });
      catEl.value = "";
      itemsEl.value = "";
      saveData();
      renderAll();
      showToast(`Added "${category}" skill group`);
    });

    // Add new Education entry
    document.getElementById("add-edu-btn").addEventListener("click", () => {
      const degEl = document.getElementById("f-edu-degree");
      const instEl = document.getElementById("f-edu-inst");
      const shortEl = document.getElementById("f-edu-short");
      const focusEl = document.getElementById("f-edu-focus");
      const degree = degEl.value.trim();
      const institution = instEl.value.trim();
      if (!degree || !institution) {
        showToast("Enter both degree and institution");
        return;
      }
      state.data.education.unshift({
        id: `edu-${Date.now()}`,
        degree,
        institution,
        short: shortEl.value.trim() || "DEG",
        focus: focusEl.value.trim()
      });
      degEl.value = "";
      instEl.value = "";
      shortEl.value = "";
      focusEl.value = "";
      saveData();
      renderAll();
      showToast(`Added "${degree}"`);
    });

    // Add new experience entry inside editor
    document.getElementById("add-exp-btn").addEventListener("click", () => {
      const roleInput = document.getElementById("f-exp-role");
      const companyInput = document.getElementById("f-exp-company");
      const periodInput = document.getElementById("f-exp-period");
      const locationInput = document.getElementById("f-exp-location");
      const highlightsInput = document.getElementById("f-exp-highlights");

      const role = roleInput.value.trim();
      const company = companyInput.value.trim();
      if (!role || !company) {
        showToast("Please enter both a job title and company name");
        return;
      }

      const highlights = highlightsInput.value
        .split("\n")
        .map((line) => line.replace(/^[-•*]\s*/, "").trim())
        .filter(Boolean);

      if (!Array.isArray(state.data.experience)) state.data.experience = [];
      state.data.experience.unshift({
        id: `exp-${Date.now()}`,
        role,
        company,
        period: periodInput.value.trim(),
        location: locationInput.value.trim(),
        highlights
      });

      roleInput.value = "";
      companyInput.value = "";
      periodInput.value = "";
      locationInput.value = "";
      highlightsInput.value = "";
      saveData();
      renderAll();
      showToast(`Added "${role}" at ${company}`);
    });

    // Add new project inside editor
    document.getElementById("add-project-btn").addEventListener("click", () => {
      const titleInput = document.getElementById("f-proj-title");
      const typeInput = document.getElementById("f-proj-type");
      const summaryInput = document.getElementById("f-proj-summary");
      const tagsInput = document.getElementById("f-proj-tags");

      const title = titleInput.value.trim();
      const summary = summaryInput.value.trim();
      if (!title || !summary) {
        showToast("Please enter both a project title and description");
        return;
      }
      const tags = tagsInput.value
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      state.data.projects.push({
        id: `custom-${Date.now()}`,
        type: typeInput.value.trim() || "Project",
        title,
        summary,
        tags: tags.length ? tags : ["Mule 4"],
        flowSteps: [
          { label: "Project Summary", desc: summary }
        ]
      });

      titleInput.value = "";
      typeInput.value = "";
      summaryInput.value = "";
      tagsInput.value = "";
      saveData();
      renderAll();
      showToast(`Added "${title}" to your resume`);
    });

    // Reset back to original PDF data
    document.getElementById("reset-data-btn").addEventListener("click", () => {
      state.data = clone(window.DEFAULT_RESUME_DATA);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
      renderAll();
      openEditDrawer();
      showToast("Restored original PDF resume data");
    });

    // Escape closes modal/drawer
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!document.getElementById("project-modal").hidden) closeProjectModal();
        if (!document.getElementById("edit-drawer").hidden) closeEditDrawer();
      }
    });
  }

  initTheme();
  renderAll();
  initScrollReveal();
  bindEvents();
})();
