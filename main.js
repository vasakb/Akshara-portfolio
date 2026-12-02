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
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));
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
          <div class="highlight-card">
            <div class="highlight-value">${escapeHtml(item.value)}</div>
            <div class="highlight-label">${escapeHtml(item.label)}</div>
          </div>`
        )
        .join("");
    }
  }

  function buildProjectLinksHtml(project) {
    const links = [];

    if (project.demoVideo) {
      links.push(
        `<button type="button" class="link-pill link-pill-primary" data-open-video="${escapeHtml(project.id)}">Live Demo &#9654;</button>`
      );
      if (project.liveUrl) {
        links.push(
          `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="link-pill projects-links-btn">Project Link &nearr;</a>`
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
        return `
          <article class="project-card" data-project-id="${escapeHtml(project.id)}">
            <div class="project-top">
              <span class="project-number">${escapeHtml(project.number)}</span>
              <span class="project-category">${escapeHtml(project.categoryLabel)}</span>
            </div>

            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-tagline">${escapeHtml(project.tagline)}</p>

            <ul class="project-bullets">
              ${topBullets.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>

            <div class="project-stack">
              ${project.stack.map((tech) => `<span class="tech-pill">${escapeHtml(tech)}</span>`).join("")}
            </div>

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
        <div class="skill-card">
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
        <div class="profile-card">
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
    if (!project || !project.demoVideo || !modal) return;

    lastFocusedEl = document.activeElement;
    modalCategory.textContent = `${project.categoryLabel} • Live Demo`;
    modalTitle.textContent = project.title;

    const actionLinks = [];
    if (project.liveUrl) {
      actionLinks.push(
        `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="link-pill link-pill-primary projects-links-btn">Project Link &nearr;</a>`
      );
    }
    if (project.githubUrl) {
      actionLinks.push(
        `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="link-pill">GitHub &nearr;</a>`
      );
    }

    modalBody.innerHTML = `
      <div class="modal-video-wrap">
        <video class="modal-video" controls autoplay playsinline preload="metadata">
          <source src="${escapeHtml(project.demoVideo)}" type="video/mp4" />
          Your browser does not support HTML5 video playback.
        </video>
      </div>
      <div class="project-links" style="margin-top:18px;">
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

  function init() {
    initTheme();
    renderProfile();
    renderProjects("all");
    renderSkills();
    renderCodingProfiles();
    renderEducation();
    bindEvents();

    const yearEl = document.getElementById("footer-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  init();
})();
