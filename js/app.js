(() => {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA is missing. Make sure js/config.js loads before js/app.js.");
    return;
  }

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function createSvg(pathStrings, size = 18, viewBox = "0 0 24 24", fill = "none") {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("viewBox", viewBox);
    svg.setAttribute("fill", fill);
    svg.setAttribute("aria-hidden", "true");
    if (fill === "none") {
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "2");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
    }
    pathStrings.forEach((d) => {
      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", d);
      svg.appendChild(path);
    });
    return svg;
  }

  function socialIcon(type) {
    switch (type) {
      case "github":
        return createSvg(
          [
            "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
            "M9 18c-4.51 2-5-2-7-2"
          ],
          15
        );
      case "linkedin":
        return createSvg(
          [
            "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
            "M2 9h4v12H2z",
            "M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"
          ],
          15
        );
      case "twitter":
        return createSvg(
          [
            "M4 4l16 16",
            "M20 4L4 20"
          ],
          14
        );
      default:
        return createSvg(["M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71", "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"], 15);
    }
  }

  function achievementIcon(category) {
    switch ((category || "").toLowerCase()) {
      case "award":
        return createSvg(["M6 9H4.5a2.5 2.5 0 0 1 0-5H6", "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", "M4 22h16", "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", "M18 2H6v7a6 6 0 0 0 12 0V2Z"], 20);
      case "certification":
        return createSvg(["M12 15l-3.5 2 1-4L6 10l4.2-.3L12 6l1.8 3.7L18 10l-3.5 3 1 4z", "M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0z"], 20);
      case "community":
        return createSvg(["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M22 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"], 20);
      default:
        return createSvg(["M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7l3-7z"], 20);
    }
  }

  function safeUrl(url) {
    if (!url || typeof url !== "string") return "#";
    const trimmed = url.trim();
    if (/^(https?:|mailto:|#)/i.test(trimmed)) return trimmed;
    if (/^[\w\-./]+$/.test(trimmed)) return trimmed; // relative site path, e.g. assets/file.pdf
    return "#";
  }

  /* ------------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------------ */
  const rootEl = document.documentElement;
  const themeBtn = $("#theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  rootEl.setAttribute("data-theme", savedTheme || (prefersDark ? "dark" : "light"));

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      rootEl.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
    });
  }

  /* ------------------------------------------------------------------------
     Header / Navigation / Scroll Spy
     ------------------------------------------------------------------------ */
  const header = $("#site-header");
  const menuToggle = $("#menu-toggle");
  const nav = $("#primary-nav");

  const updateHeaderBorder = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  };
  updateHeaderBorder();
  window.addEventListener("scroll", updateHeaderBorder, { passive: true });

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    $$(".nav-link", nav).forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  const sections = $$("main section[id]");
  const navLinks = $$(".nav-link");
  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ------------------------------------------------------------------------
     Render Profile, Hero & About
     ------------------------------------------------------------------------ */
  const { profile } = data;
  document.title = `${profile.name} — Portfolio`;

  $("#brand-initials").textContent = profile.initials;
  $("#brand-name").textContent = profile.name;
  $("#hero-availability").textContent = profile.availability;
  $("#hero-name").textContent = profile.name;
  $("#hero-role").textContent = profile.role;
  $("#hero-tagline").textContent = profile.tagline;
  $("#hero-monogram").textContent = profile.initials;
  $("#about-title").textContent = profile.aboutTitle;
  $("#footer-name").textContent = profile.name;
  $("#footer-year").textContent = String(new Date().getFullYear());

  const statsRow = $("#hero-stats");
  profile.stats.forEach((stat) => {
    const item = el("div", "stat-item");
    item.appendChild(el("span", "stat-value", stat.value));
    item.appendChild(el("span", "stat-label", stat.label));
    statsRow.appendChild(item);
  });

  function renderSocials(container) {
    profile.socials.forEach((s) => {
      const a = el("a", "social-link");
      a.href = safeUrl(s.url);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.appendChild(socialIcon(s.icon));
      a.appendChild(el("span", "", s.name));
      container.appendChild(a);
    });
  }
  renderSocials($("#hero-socials"));
  renderSocials($("#contact-socials"));

  const aboutParagraphs = $("#about-paragraphs");
  profile.aboutParagraphs.forEach((p) => {
    aboutParagraphs.appendChild(el("p", "", p));
  });

  const highlightsCard = $("#about-highlights");
  profile.highlights.forEach((h) => {
    const item = el("div", "highlight-item");
    item.appendChild(el("span", "highlight-label", h.label));
    item.appendChild(el("span", "highlight-value", h.value));
    highlightsCard.appendChild(item);
  });

  /* ------------------------------------------------------------------------
     Render Education
     ------------------------------------------------------------------------ */
  const educationList = $("#education-list");
  data.education.forEach((edu) => {
    const card = el("article", "timeline-card reveal");

    const top = el("div", "timeline-top");
    top.appendChild(el("h3", "timeline-degree", edu.degree));
    if (edu.period) top.appendChild(el("span", "timeline-period", edu.period));
    card.appendChild(top);

    const meta = el("div", "timeline-meta");
    meta.appendChild(el("span", "", edu.institution));
    if (edu.score) meta.appendChild(el("span", "timeline-score", edu.score));
    card.appendChild(meta);

    card.appendChild(el("p", "timeline-desc", edu.description));

    if (edu.coursework && edu.coursework.length) {
      const tags = el("div", "tag-row");
      edu.coursework.forEach((c) => tags.appendChild(el("span", "tag", c)));
      card.appendChild(tags);
    }

    educationList.appendChild(card);
  });

  /* ------------------------------------------------------------------------
     Render Skills with Category Filter
     ------------------------------------------------------------------------ */
  const skillFilters = $("#skill-filters");
  const skillsGrid = $("#skills-grid");
  const skillCategories = ["All", ...data.skills.map((s) => s.category)];

  function renderSkills(activeCategory) {
    skillsGrid.innerHTML = "";
    const filtered = activeCategory === "All"
      ? data.skills
      : data.skills.filter((s) => s.category === activeCategory);

    filtered.forEach((group) => {
      const card = el("article", "skill-card reveal visible");
      const heading = el("h3", "skill-category");
      heading.appendChild(el("span", "", group.category));
      heading.appendChild(el("span", "skill-count", `${group.items.length} skills`));
      card.appendChild(heading);

      const tags = el("div", "tag-row");
      group.items.forEach((skill) => tags.appendChild(el("span", "tag", skill)));
      card.appendChild(tags);
      skillsGrid.appendChild(card);
    });
  }

  skillCategories.forEach((cat, idx) => {
    const btn = el("button", `filter-btn${idx === 0 ? " active" : ""}`, cat);
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(idx === 0));
    btn.addEventListener("click", () => {
      $$(".filter-btn", skillFilters).forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderSkills(cat);
    });
    skillFilters.appendChild(btn);
  });
  renderSkills("All");

  /* ------------------------------------------------------------------------
     Render Projects with Category Filter & Detail Modal
     ------------------------------------------------------------------------ */
  const projectFilters = $("#project-filters");
  const projectsGrid = $("#projects-grid");
  const projectCategories = ["All", ...new Set(data.projects.map((p) => p.category))];

  const modal = $("#project-modal");
  const modalClose = $("#modal-close");
  let lastFocused = null;

  function openModal(project) {
    lastFocused = document.activeElement;
    $("#modal-category").textContent = project.category;
    $("#modal-title").textContent = project.title;
    $("#modal-details").textContent = project.details || project.summary;

    const hlList = $("#modal-highlights");
    hlList.innerHTML = "";
    (project.highlights || []).forEach((h) => hlList.appendChild(el("li", "", h)));

    const techRow = $("#modal-tech");
    techRow.innerHTML = "";
    (project.tech || []).forEach((t) => techRow.appendChild(el("span", "tag", t)));

    const linksRow = $("#modal-links");
    linksRow.innerHTML = "";
    if (project.liveUrl) {
      const live = el("a", "btn btn-primary", "Live Demo");
      live.href = safeUrl(project.liveUrl);
      live.target = "_blank";
      live.rel = "noopener noreferrer";
      linksRow.appendChild(live);
    }
    if (project.repoUrl) {
      const repo = el("a", "btn btn-secondary", "GitHub Repo");
      repo.href = safeUrl(project.repoUrl);
      repo.target = "_blank";
      repo.rel = "noopener noreferrer";
      linksRow.appendChild(repo);
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  function renderProjects(activeCategory) {
    projectsGrid.innerHTML = "";
    const filtered = activeCategory === "All"
      ? data.projects
      : data.projects.filter((p) => p.category === activeCategory);

    filtered.forEach((proj, idx) => {
      const card = el("article", "project-card reveal visible");
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `View details for ${proj.title}`);

      const banner = el("div", "project-banner");
      banner.setAttribute("data-accent", proj.accent || "cobalt");
      banner.appendChild(el("span", "project-category-badge", proj.category));
      banner.appendChild(el("span", "project-banner-num", String(idx + 1).padStart(2, "0")));
      card.appendChild(banner);

      const body = el("div", "project-body");
      body.appendChild(el("h3", "project-title", proj.title));
      body.appendChild(el("p", "project-summary", proj.summary));

      const tags = el("div", "tag-row");
      proj.tech.forEach((t) => tags.appendChild(el("span", "tag", t)));
      body.appendChild(tags);

      const footer = el("div", "project-footer");
      const links = el("div", "project-links");
      if (proj.liveUrl) {
        const live = el("a", "text-link", "Live Demo ↗");
        live.href = safeUrl(proj.liveUrl);
        live.target = "_blank";
        live.rel = "noopener noreferrer";
        live.addEventListener("click", (e) => e.stopPropagation());
        links.appendChild(live);
      }
      if (proj.repoUrl) {
        const repo = el("a", "text-link", "Code ↗");
        repo.href = safeUrl(proj.repoUrl);
        repo.target = "_blank";
        repo.rel = "noopener noreferrer";
        repo.addEventListener("click", (e) => e.stopPropagation());
        links.appendChild(repo);
      }
      footer.appendChild(links);
      footer.appendChild(el("span", "details-hint", "Details →"));
      body.appendChild(footer);

      card.appendChild(body);
      card.addEventListener("click", () => openModal(proj));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(proj);
        }
      });

      projectsGrid.appendChild(card);
    });
  }

  projectCategories.forEach((cat, idx) => {
    const btn = el("button", `filter-btn${idx === 0 ? " active" : ""}`, cat);
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(idx === 0));
    btn.addEventListener("click", () => {
      $$(".filter-btn", projectFilters).forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(cat);
    });
    projectFilters.appendChild(btn);
  });
  renderProjects("All");

  /* ------------------------------------------------------------------------
     Render Achievements
     ------------------------------------------------------------------------ */
  const achievementsGrid = $("#achievements-grid");
  data.achievements.forEach((ach) => {
    const card = el("article", "achievement-card reveal");

    const iconWrap = el("div", "achievement-icon");
    iconWrap.appendChild(achievementIcon(ach.category));
    card.appendChild(iconWrap);

    const content = el("div", "achievement-content");
    const top = el("div", "achievement-top");
    top.appendChild(el("span", "achievement-badge", ach.category));
    top.appendChild(el("span", "achievement-year", ach.year));
    content.appendChild(top);

    content.appendChild(el("h3", "achievement-title", ach.title));
    content.appendChild(el("p", "achievement-issuer", ach.issuer));
    content.appendChild(el("p", "achievement-desc", ach.description));
    if (ach.certificateUrl) {
      const cert = el("a", "text-link achievement-link", "View Certificate ↗");
      cert.href = safeUrl(ach.certificateUrl);
      cert.target = "_blank";
      cert.rel = "noopener noreferrer";
      content.appendChild(cert);
    }
    card.appendChild(content);

    achievementsGrid.appendChild(card);
  });

  /* ------------------------------------------------------------------------
     Contact Panel & Working Contact Form
     ------------------------------------------------------------------------ */
  const emailLink = $("#contact-email-link");
  emailLink.textContent = profile.email;
  emailLink.href = `mailto:${profile.email}`;

  const copyBtn = $("#copy-email-btn");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      copyBtn.textContent = "Copied!";
    } catch {
      const ta = document.createElement("textarea");
      ta.value = profile.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      copyBtn.textContent = "Copied!";
    }
    setTimeout(() => (copyBtn.textContent = "Copy"), 1800);
  });

  const formConfig = data.contactForm || { provider: "mailto" };
  const providerNote = $("#form-provider-note");
  const providerMap = {
    netlify: "Submissions are delivered securely via Netlify Forms.",
    web3forms: "Submissions are delivered directly to email via Web3Forms.",
    formspree: "Submissions are delivered directly to email via Formspree.",
    mailto: "Currently in direct-email mode: submitting opens your email app with the message pre-filled. Switch provider in js/config.js to Netlify, Web3Forms, or Formspree for in-page delivery."
  };
  providerNote.textContent = providerMap[formConfig.provider] || providerMap.mailto;

  const form = $("#contact-form");
  const submitBtn = $("#submit-btn");
  const submitLabel = $("#submit-label");
  const statusEl = $("#form-status");

  function setStatus(type, message) {
    statusEl.className = `form-status show ${type}`;
    statusEl.textContent = message;
  }

  function clearError(fieldName) {
    const input = $(`#${fieldName}`, form);
    const err = $(`#error-${fieldName}`, form);
    if (input) input.classList.remove("invalid");
    if (err) err.textContent = "";
  }

  function setError(fieldName, msg) {
    const input = $(`#${fieldName}`, form);
    const err = $(`#error-${fieldName}`, form);
    if (input) input.classList.add("invalid");
    if (err) err.textContent = msg;
  }

  ["name", "email", "subject", "message"].forEach((field) => {
    const input = $(`#${field}`, form);
    if (input) input.addEventListener("input", () => clearError(field));
  });

  function validateForm(values) {
    let valid = true;
    ["name", "email", "subject", "message"].forEach(clearError);

    if (!values.name || values.name.length < 2) {
      setError("name", "Please enter your name.");
      valid = false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!values.email || !emailPattern.test(values.email)) {
      setError("email", "Please enter a valid email address.");
      valid = false;
    }
    if (!values.subject || values.subject.length < 3) {
      setError("subject", "Please add a brief subject.");
      valid = false;
    }
    if (!values.message || values.message.length < 10) {
      setError("message", "Please write at least 10 characters.");
      valid = false;
    }
    return valid;
  }

  function openMailtoFallback(values) {
    const subject = encodeURIComponent(`[Portfolio] ${values.subject}`);
    const body = encodeURIComponent(
      `Hi ${profile.firstName || profile.name},\n\n${values.message}\n\n—\nFrom: ${values.name} (${values.email})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus(
      "info",
      "Your email app has been opened with your message ready to send. Prefer in-page submission? Configure Netlify Forms, Web3Forms, or Formspree in js/config.js."
    );
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const honeypot = form.elements["bot-field"];
    if (honeypot && honeypot.value) return; // Silent spam trap

    const values = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      subject: form.elements.subject.value.trim(),
      message: form.elements.message.value.trim()
    };

    if (!validateForm(values)) {
      setStatus("error", "Please fix the highlighted fields before sending.");
      return;
    }

    const provider = (formConfig.provider || "mailto").toLowerCase();

    if (provider === "mailto") {
      openMailtoFallback(values);
      return;
    }

    submitBtn.disabled = true;
    submitLabel.textContent = "Sending...";
    statusEl.className = "form-status";

    try {
      if (provider === "netlify") {
        const body = new URLSearchParams(new FormData(form)).toString();
        const res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body
        });
        if (!res.ok) throw new Error(`Netlify returned ${res.status}`);
      } else if (provider === "web3forms") {
        if (!formConfig.web3formsKey || formConfig.web3formsKey.startsWith("YOUR_")) {
          throw new Error("Web3Forms key is not configured yet in js/config.js.");
        }
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: formConfig.web3formsKey,
            from_name: values.name,
            subject: `[Portfolio] ${values.subject}`,
            ...values
          })
        });
        const json = await res.json();
        if (!res.ok || !json.success) throw new Error(json.message || "Submission failed.");
      } else if (provider === "formspree") {
        if (!formConfig.formspreeEndpoint || formConfig.formspreeEndpoint.includes("YOUR_FORM_ID")) {
          throw new Error("Formspree endpoint is not configured yet in js/config.js.");
        }
        const res = await fetch(formConfig.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(values)
        });
        if (!res.ok) throw new Error("Formspree submission failed.");
      } else {
        openMailtoFallback(values);
        return;
      }

      form.reset();
      setStatus("success", "Thanks for reaching out! Your message has been sent successfully.");
    } catch (err) {
      setStatus(
        "error",
        `Could not send automatically (${err.message}). You can email me directly at ${profile.email}.`
      );
    } finally {
      submitBtn.disabled = false;
      submitLabel.textContent = "Send Message";
    }
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal Animation
     ------------------------------------------------------------------------ */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((node) => observer.observe(node));
  } else {
    revealEls.forEach((node) => node.classList.add("visible"));
  }
})();
