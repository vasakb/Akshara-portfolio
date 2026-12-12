(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const root = document.documentElement;
  const themeButtons = document.querySelectorAll("[data-theme-value]");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const projectsGrid = document.getElementById("projects-grid");
  const skillsGrid = document.getElementById("skills-grid");
  const profilesGrid = document.getElementById("profiles-grid");
  const highlightsGrid = document.getElementById("highlights-grid");
  const ossStatsGrid = document.getElementById("oss-stats-grid");
  const ossPrsGrid = document.getElementById("oss-prs-grid");
  const educationCard = document.getElementById("education-card");
  const filterButtons = document.querySelectorAll(".filter-btn");

  const modal = document.getElementById("project-modal");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");
  const toast = document.getElementById("toast");

  let toastTimer = null;
  let lastFocusedEl = null;

  /* ------------------------------------------------------------------------
     Theme Handling
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", resolved);
    localStorage.setItem("portfolio-theme", resolved);
    themeButtons.forEach((btn) => {
      const isActive = btn.getAttribute("data-theme-value") === resolved;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function initTheme() {
    const saved = localStorage.getItem("portfolio-theme");
    applyTheme(saved || "dark");
  }

  /* ------------------------------------------------------------------------
     Toast Notification
     ------------------------------------------------------------------------ */
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     Render Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderProfile() {
    const { profile, highlights } = data;
    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el && value) el.textContent = value;
    };

    setText("hero-availability", profile.availability);
    setText("hero-name", profile.name);
    setText("hero-summary", profile.summary);
    setText("hero-location", profile.location);
    setText("hero-degree", profile.degreeTag);

    const heroActions = document.getElementById("hero-actions");
    const emailBtn = document.getElementById("hero-email");
    if (heroActions && profile.github) {
      const ghLink = document.createElement("a");
      ghLink.href = profile.github;
      ghLink.target = "_blank";
      ghLink.rel = "noopener noreferrer";
      ghLink.className = "btn btn-secondary";
      ghLink.textContent = "GitHub";
      heroActions.insertBefore(ghLink, emailBtn);
    }

    if (heroActions && profile.leetcode) {
      const lcLink = document.createElement("a");
      lcLink.href = profile.leetcode;
      lcLink.target = "_blank";
      lcLink.rel = "noopener noreferrer";
      lcLink.className = "btn btn-secondary";
      lcLink.textContent = "LeetCode";
      heroActions.insertBefore(lcLink, emailBtn);
    }

    if (heroActions && profile.resumeUrl) {
      const resumeLink = document.createElement("a");
      resumeLink.href = profile.resumeUrl;
      resumeLink.target = "_blank";
      resumeLink.rel = "noopener noreferrer";
      resumeLink.className = "btn btn-secondary";
      resumeLink.textContent = "Resume (PDF)";
      heroActions.insertBefore(resumeLink, emailBtn);
    }

    if (highlightsGrid) {
      highlightsGrid.innerHTML = highlights
        .map(
          (item) => `
          <div class="highlight-card tilt-card">
            <div class="highlight-value">${escapeHtml(item.value)}</div>
            <div class="highlight-label">${escapeHtml(item.label)}</div>
          </div>`
        )
        .join("");
    }
  }

  function buildProjectLinksHtml(project) {
    const links = [];

    if (project.demoVideo || project.youtubeId) {
      links.push(
        `<button type="button" class="link-pill link-pill-primary" data-open-video="${escapeHtml(project.id)}">Live Demo &#9654;</button>`
      );
      if (project.liveUrl) {
        links.push(
          `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="link-pill projects-links-btn">${project.youtubeId ? "Watch on YouTube" : "Project Link"} &nearr;</a>`
        );
      }
    } else if (project.liveUrl) {
      links.push(
        `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="link-pill link-pill-primary">Live Demo &nearr;</a>`
      );
    }

    if (project.githubUrl) {
      links.push(
        `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="link-pill">GitHub &nearr;</a>`
      );
    }

    if (!links.length) {
      links.push(`<span class="status-badge-pending">Deployment links coming soon</span>`);
    }

    return links.join("");
  }

  function renderProjects(filter = "all") {
    if (!projectsGrid) return;

    const list =
      filter === "all"
        ? data.projects
        : data.projects.filter((project) => project.category === filter);

    projectsGrid.innerHTML = list
      .map((project) => {
        const topBullets = project.highlights.slice(0, 3);
        const featuredClass = project.featured ? " project-card-featured" : "";
        const featuredBadge = project.featured
          ? `<span class="project-featured-badge">SIH 2026 Featured</span>`
          : "";
        const videoNoteHtml = project.videoNote
          ? `<p class="project-video-note">${escapeHtml(project.videoNote)}</p>`
          : "";
        return `
          <article class="project-card tilt-card reveal-3d${featuredClass}" data-project-id="${escapeHtml(project.id)}">
            <div class="project-top">
              <span class="project-number">${escapeHtml(project.number)}</span>
              <span class="project-category">${escapeHtml(project.categoryLabel)}</span>
              ${featuredBadge}
            </div>

            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-tagline">${escapeHtml(project.tagline)}</p>

            <ul class="project-bullets">
              ${topBullets.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>

            <div class="project-stack">
              ${project.stack.map((tech) => `<span class="tech-pill">${escapeHtml(tech)}</span>`).join("")}
            </div>

            ${videoNoteHtml}

            <div class="project-footer">
              <div class="project-links">
                ${buildProjectLinksHtml(project)}
              </div>
              <button
                type="button"
                class="details-btn"
                data-open-project="${escapeHtml(project.id)}"
              >
                Details &rarr;
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderSkills() {
    if (!skillsGrid) return;

    skillsGrid.innerHTML = data.skills
      .map(
        (group) => `
        <div class="skill-card tilt-card reveal-3d">
          <h3 class="skill-card-title">${escapeHtml(group.title)}</h3>
          <p class="skill-card-subtitle">${escapeHtml(group.subtitle)}</p>
          <div class="skill-tags">
            ${group.items.map((item) => `<span class="skill-tag">${escapeHtml(item)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  function renderCodingProfiles() {
    if (!profilesGrid || !Array.isArray(data.codingProfiles)) return;

    profilesGrid.innerHTML = data.codingProfiles
      .map(
        (item) => `
        <div class="profile-card tilt-card reveal-3d">
          <div>
            <div class="profile-card-head">
              <h3 class="profile-platform">${escapeHtml(item.platform)}</h3>
              <span class="profile-handle">${escapeHtml(item.handle)}</span>
            </div>
            <p class="profile-summary">${escapeHtml(item.summary)}</p>
            <div class="profile-badges">
              ${item.badges.map((badge) => `<span class="profile-badge">${escapeHtml(badge)}</span>`).join("")}
            </div>
          </div>
          <div class="profile-card-footer">
            <a
              href="${escapeHtml(item.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="link-pill link-pill-primary"
            >
              ${escapeHtml(item.ctaLabel)} &nearr;
            </a>
          </div>
        </div>`
      )
      .join("");
  }

  function renderOpenSource() {
    const oss = data.openSource;
    if (!oss) return;

    const eyebrow = document.getElementById("oss-eyebrow");
    const title = document.getElementById("oss-title");
    const subtitle = document.getElementById("oss-subtitle");
    const ghLink = document.getElementById("oss-github-link");

    if (eyebrow) eyebrow.textContent = oss.eyebrow;
    if (title) title.textContent = oss.title;
    if (subtitle) subtitle.textContent = oss.subtitle;
    if (ghLink && oss.profileUrl) ghLink.href = oss.profileUrl;

    if (ossStatsGrid && Array.isArray(oss.stats)) {
      ossStatsGrid.innerHTML = oss.stats
        .map(
          (stat) => `
          <div class="oss-stat-card tilt-card reveal-3d">
            <div class="oss-stat-value">${escapeHtml(stat.value)}</div>
            <div class="oss-stat-label">${escapeHtml(stat.label)}</div>
          </div>`
        )
        .join("");
    }

    if (ossPrsGrid && Array.isArray(oss.prs)) {
      ossPrsGrid.innerHTML = oss.prs
        .map(
          (pr) => `
          <a
            href="${escapeHtml(pr.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="oss-pr-card tilt-card reveal-3d"
          >
            <div>
              <div class="oss-pr-head">
                <span class="oss-pr-repo">${escapeHtml(pr.repo)} ${escapeHtml(pr.number)}</span>
                <span class="oss-pr-tag">${escapeHtml(pr.tag)}</span>
              </div>
              <h3 class="oss-pr-title">${escapeHtml(pr.title)}</h3>
            </div>
            <div class="oss-pr-footer">
              <span class="oss-pr-merged">● Merged</span>
              <span>View PR &nearr;</span>
            </div>
          </a>`
        )
        .join("");
    }
  }

  function renderEducation() {
    if (!educationCard) return;
    const { education } = data;

    educationCard.innerHTML = `
      <div>
        <h3 class="edu-degree">${escapeHtml(education.degree)}</h3>
        <p class="edu-school">${escapeHtml(education.institution)}</p>
        <div class="edu-meta-row">
          <span class="edu-badge">${escapeHtml(education.period)}</span>
          <span class="edu-badge">${escapeHtml(education.details)}</span>
        </div>
        <p class="edu-location">${escapeHtml(education.location)}</p>
      </div>
      <div>
        <h4 class="edu-focus-title">Current Focus</h4>
        <ul class="edu-focus-list">
          ${education.focusPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Project Modal
     ------------------------------------------------------------------------ */
  function openProjectModal(projectId) {
    const project = data.projects.find((p) => p.id === projectId);
    if (!project || !modal) return;

    lastFocusedEl = document.activeElement;
    modalCategory.textContent = project.categoryLabel;
    modalTitle.textContent = project.title;

    const linksHtml = buildProjectLinksHtml(project);

    modalBody.innerHTML = `
      <p style="margin-top:0;color:var(--text-secondary);">${escapeHtml(project.description)}</p>

      <h4 class="modal-section-label">Key Implementation Highlights</h4>
      <ul class="modal-list">
        ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>

      <h4 class="modal-section-label">Tech Stack</h4>
      <div class="project-stack" style="margin-bottom:14px;">
        ${project.stack.map((tech) => `<span class="tech-pill">${escapeHtml(tech)}</span>`).join("")}
      </div>

      <div class="modal-note">
        <strong>Deployment &amp; Hosting:</strong> ${escapeHtml(project.deploymentNotes)}
      </div>

      <div class="project-links" style="margin-top:20px;">
        ${linksHtml}
      </div>
    `;

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function openVideoModal(projectId) {
    const project = data.projects.find((p) => p.id === projectId);
    if (!project || (!project.demoVideo && !project.youtubeId) || !modal) return;

    lastFocusedEl = document.activeElement;
    modalCategory.textContent = `${project.categoryLabel} • Live Demo`;
    modalTitle.textContent = project.title;

    const actionLinks = [];
    if (project.liveUrl) {
      actionLinks.push(
        `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="link-pill link-pill-primary projects-links-btn">${project.youtubeId ? "Watch on YouTube" : "Project Link"} &nearr;</a>`
      );
    }
    if (project.githubUrl) {
      actionLinks.push(
        `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="link-pill">GitHub &nearr;</a>`
      );
    }

    const mediaHtml = project.youtubeId
      ? `<div class="modal-video-wrap modal-video-embed">
          <iframe
            class="modal-video-iframe"
            src="https://www.youtube.com/embed/${encodeURIComponent(project.youtubeId)}?autoplay=1&rel=0"
            title="${escapeHtml(project.title)} Demo Video"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
          ></iframe>
        </div>`
      : `<div class="modal-video-wrap">
          <video class="modal-video" controls autoplay playsinline preload="metadata">
            <source src="${escapeHtml(project.demoVideo)}" type="video/mp4" />
            Your browser does not support HTML5 video playback.
          </video>
        </div>`;

    const clarityNote = escapeHtml(
      project.videoNote || "Tip: View at 0.90–0.95 zoom or fullscreen for best clarity."
    );

    modalBody.innerHTML = `
      ${mediaHtml}
      <p class="modal-clarity-note">${clarityNote}</p>
      <div class="project-links" style="margin-top:14px;">
        ${actionLinks.join("")}
      </div>
    `;

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    const activeVideo = modalBody ? modalBody.querySelector("video") : null;
    if (activeVideo) {
      activeVideo.pause();
    }
    if (modalBody) {
      modalBody.innerHTML = "";
    }
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Events & Initialization
     ------------------------------------------------------------------------ */
  function bindEvents() {
    themeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(btn.getAttribute("data-theme-value"));
      });
    });

    if (mobileMenuToggle && mobileNav) {
      mobileMenuToggle.addEventListener("click", () => {
        const isOpen = !mobileNav.hidden;
        mobileNav.hidden = isOpen;
        mobileMenuToggle.setAttribute("aria-expanded", String(!isOpen));
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileNav.hidden = true;
          mobileMenuToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderProjects(btn.dataset.filter || "all");
        initScrollReveal();
        init3DTilt();
      });
    });

    if (projectsGrid) {
      projectsGrid.addEventListener("click", (event) => {
        const videoTrigger = event.target.closest("[data-open-video]");
        if (videoTrigger) {
          openVideoModal(videoTrigger.getAttribute("data-open-video"));
          return;
        }
        const trigger = event.target.closest("[data-open-project]");
        if (trigger) {
          openProjectModal(trigger.getAttribute("data-open-project"));
        }
      });
    }

    if (modalBody) {
      modalBody.addEventListener("click", (event) => {
        const videoTrigger = event.target.closest("[data-open-video]");
        if (videoTrigger) {
          openVideoModal(videoTrigger.getAttribute("data-open-video"));
        }
      });
    }

    if (modalClose) {
      modalClose.addEventListener("click", closeProjectModal);
    }

    if (modal) {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) {
          closeProjectModal();
        }
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeProjectModal();
      }
    });

    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.getAttribute("data-copy");
        if (!value) return;
        try {
          await navigator.clipboard.writeText(value);
          showToast(`Copied ${value}`);
        } catch {
          showToast(`Copy unavailable — ${value}`);
        }
      });
    });

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = document.getElementById("sender-name").value.trim();
        const subject = document.getElementById("message-subject").value.trim();
        const message = document.getElementById("message-body").value.trim();

        const mailtoSubject = encodeURIComponent(subject || "Portfolio Inquiry");
        const mailtoBody = encodeURIComponent(`Hi Akshara,\n\n${message}\n\nBest regards,\n${name}`);
        window.location.href = `mailto:${data.profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
        showToast("Opening email client...");
      });
    }
  }

  /* ------------------------------------------------------------------------
     Subtle 3D Card Tilt & Specular Sheen
     ------------------------------------------------------------------------ */
  function init3DTilt() {
    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canHover =
      window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reducedMotion || !canHover) return;

    const cards = document.querySelectorAll(".tilt-card, .hero-3d-card");

    if (document.body.dataset.cursorBound !== "true") {
      document.body.dataset.cursorBound = "true";
      window.addEventListener(
        "mousemove",
        (e) => {
          root.style.setProperty("--cursor-x", `${e.clientX}px`);
          root.style.setProperty("--cursor-y", `${e.clientY}px`);
        },
        { passive: true }
      );
    }
    cards.forEach((card) => {
      if (card.dataset.tiltBound === "true") return;
      card.dataset.tiltBound = "true";

      const maxTilt = card.classList.contains("hero-3d-card") ? 7 : 4;

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = (x / rect.width) * 2 - 1;
        const py = (y / rect.height) * 2 - 1;

        const rotateY = px * maxTilt;
        const rotateX = -py * maxTilt;

        card.style.setProperty("--mx", `${x.toFixed(1)}px`);
        card.style.setProperty("--my", `${y.toFixed(1)}px`);
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(2px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     3D Scroll Reveal
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal-3d");
    if (!items.length) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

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

    items.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        observer.observe(el);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Interactive 3D Icosahedron / Neural Mesh in Hero
     ------------------------------------------------------------------------ */
  function initHero3DCanvas() {
    const canvas = document.getElementById("hero-3d-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ];
    const verts = rawVerts.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return { x: x / len, y: y / len, z: z / len };
    });

    const edges = [];
    for (let i = 0; i < verts.length; i++) {
      for (let j = i + 1; j < verts.length; j++) {
        const d = Math.hypot(
          verts[i].x - verts[j].x,
          verts[i].y - verts[j].y,
          verts[i].z - verts[j].z
        );
        if (d < 1.15) edges.push([i, j]);
      }
    }

    // Inner core octahedron for layered 3D depth
    const innerVerts = [
      { x: 0.45, y: 0, z: 0 }, { x: -0.45, y: 0, z: 0 },
      { x: 0, y: 0.45, z: 0 }, { x: 0, y: -0.45, z: 0 },
      { x: 0, y: 0, z: 0.45 }, { x: 0, y: 0, z: -0.45 },
    ];
    const innerEdges = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2],
    ];

    let angleY = 0.4;
    let angleX = 0.25;
    let targetVelY = 0.0045;
    let targetVelX = 0.002;

    const card = document.getElementById("hero-3d-card");
    if (card && !reducedMotion) {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        targetVelY = 0.004 + nx * 0.014;
        targetVelX = 0.002 - ny * 0.012;
      });
      card.addEventListener("mouseleave", () => {
        targetVelY = 0.0045;
        targetVelX = 0.002;
      });
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function project(v, w, h, scale) {
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const x1 = v.x * cosY - v.z * sinY;
      const z1 = v.x * sinY + v.z * cosY;
      const y2 = v.y * cosX - z1 * sinX;
      const z2 = v.y * sinX + z1 * cosX;

      const fov = 3.2;
      const perspective = fov / (fov - z2);
      return {
        x: w / 2 + x1 * scale * perspective,
        y: h / 2 + y2 * scale * perspective,
        z: z2,
      };
    }

    function draw() {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (!w || !h) return;

      ctx.clearRect(0, 0, w, h);

      const isDark = root.getAttribute("data-theme") === "dark";
      const accentRgb = isDark ? "45, 212, 191" : "15, 118, 110";
      const scale = Math.min(w, h) * 0.34;

      const projOuter = verts.map((v) => project(v, w, h, scale));
      const projInner = innerVerts.map((v) => project(v, w, h, scale));

      // Draw inner core edges
      innerEdges.forEach(([a, b]) => {
        const p1 = projInner[a];
        const p2 = projInner[b];
        ctx.strokeStyle = `rgba(${accentRgb}, 0.22)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      // Draw outer edges with depth-based opacity
      edges.forEach(([a, b]) => {
        const p1 = projOuter[a];
        const p2 = projOuter[b];
        const depth = (p1.z + p2.z) * 0.5;
        const alpha = Math.max(0.16, Math.min(0.75, 0.42 + depth * 0.3));
        ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(2)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      // Draw nodes
      projOuter.forEach((p) => {
        const alpha = Math.max(0.3, Math.min(0.95, 0.58 + p.z * 0.35));
        const radius = Math.max(2.2, 3.6 + p.z * 1.4);
        ctx.fillStyle = `rgba(${accentRgb}, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!reducedMotion) {
        angleY += targetVelY;
        angleX += targetVelX;
        requestAnimationFrame(draw);
      }
    }

    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  /* ------------------------------------------------------------------------
     Disappear & Appear Rotating Hero Text
     ------------------------------------------------------------------------ */
  function initRotatingText() {
    const el = document.getElementById("rotating-phrase");
    if (!el) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const phrases = [
      "full-stack web apps.",
      "AI-powered mobile apps.",
      "Layer5 & Meshery UI.",
      "real-time Socket.IO systems.",
    ];
    let index = 0;

    setInterval(() => {
      el.classList.add("is-fading");
      setTimeout(() => {
        index = (index + 1) % phrases.length;
        el.textContent = phrases[index];
        el.classList.remove("is-fading");
      }, 340);
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Ambient Background Particles (Dark & Light Mode)
     ------------------------------------------------------------------------ */
  function initAmbientParticles() {
    const canvas = document.getElementById("bg-particles-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let w = 0;
    let h = 0;
    const mouse = { x: -9999, y: -9999 };
    const count = 28;
    const particles = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      particles.length = 0;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * (w || 1200),
          y: Math.random() * (h || 800),
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: 1.2 + Math.random() * 1.6,
        });
      }
    }

    window.addEventListener(
      "mousemove",
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      },
      { passive: true }
    );

    window.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    function frame() {
      ctx.clearRect(0, 0, w, h);
      const isDark = root.getAttribute("data-theme") === "dark";
      const dotRgb = isDark ? "45, 212, 191" : "15, 118, 110";
      const dotAlpha = isDark ? 0.34 : 0.2;
      const lineAlphaMax = isDark ? 0.14 : 0.08;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        // Subtle cursor connection
        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (md < 170) {
          const alpha = (1 - md / 170) * (isDark ? 0.26 : 0.16);
          ctx.strokeStyle = `rgba(${dotRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        // Neighbor connections
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 130) {
            const alpha = (1 - d / 130) * lineAlphaMax;
            ctx.strokeStyle = `rgba(${dotRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(${dotRgb}, ${dotAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(frame);
    }

    resize();
    seed();
    window.addEventListener("resize", resize);
    frame();
  }

  function init() {
    initTheme();
    renderProfile();
    renderProjects("all");
    renderOpenSource();
    renderSkills();
    renderCodingProfiles();
    renderEducation();
    bindEvents();
    initScrollReveal();
    init3DTilt();
    initHero3DCanvas();
    initAmbientParticles();
    initRotatingText();

    const yearEl = document.getElementById("footer-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  init();
})();
