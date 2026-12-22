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

  function logoImg(src, alt, className = "") {
    const img = document.createElement("img");
    img.src = safeUrl(src);
    img.alt = alt;
    if (className) img.className = className;
    img.loading = "lazy";
    return img;
  }

  function topicIcon(type, size = 18) {
    switch (type) {
      case "calendar":
        return createSvg(["M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"], size);
      case "code":
        return createSvg(["m16 18 6-6-6-6M8 6l-6 6 6 6"], size);
      case "layers":
        return createSvg(["m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z", "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65", "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"], size);
      case "dsa":
        return createSvg(["M12 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z", "M5 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z", "M19 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z", "M10.5 10.5 6.8 14.3M13.5 10.5l3.7 3.8"], size);
      case "oop":
        return createSvg(["M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z", "m3.3 7 8.7 5 8.7-5M12 22V12"], size);
      case "dbms":
        return createSvg(["M12 2C7 2 3 3.79 3 6s4 4 9 4 9-1.79 9-4-4-4-9-4Z", "M3 6v6c0 2.21 4 4 9 4s9-1.79 9-4V6", "M3 12v6c0 2.21 4 4 9 4s9-1.79 9-4v-6"], size);
      case "os":
        return createSvg(["M6 6h12v12H6z", "M9 9h6v6H9z", "M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"], size);
      case "se":
        return createSvg(["M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"], size);
      case "healthcare":
        return createSvg(["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z", "M9 12h6M12 9v6"], size);
      case "charging":
        return createSvg(["M13 2 3 14h9l-1 8 10-12h-9l1-8Z"], size);
      default:
        return createSvg(["M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7l3-7z"], size);
    }
  }

  function socialLogo(type) {
    if (type === "github") return logoImg("assets/logos/github.svg", "GitHub", "mono-logo-img");
    if (type === "linkedin") return logoImg("assets/logos/linkedin.svg", "LinkedIn");
    return createSvg(["M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71", "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"], 15);
  }

  function safeUrl(url) {
    if (!url || typeof url !== "string") return "#";
    const trimmed = url.trim();
    if (/^(https?:|mailto:|#)/i.test(trimmed)) return trimmed;
    if (/^[\w\-./]+$/.test(trimmed)) return trimmed;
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
     Scroll Progress, Header & Scroll Spy
     ------------------------------------------------------------------------ */
  const header = $("#site-header");
  const menuToggle = $("#menu-toggle");
  const nav = $("#primary-nav");
  const scrollBar = $("#scroll-progress");

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 12);
    if (scrollBar) {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
      scrollBar.style.width = `${pct}%`;
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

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
     Render Profile, Hero & Rotating Focus Text
     ------------------------------------------------------------------------ */
  const { profile } = data;
  document.title = `${profile.name} — Portfolio`;

  $("#brand-initials").textContent = profile.initials;
  $("#brand-name").textContent = profile.name;
  $("#hero-availability").textContent = profile.availability;
  if (profile.yearBadge) $("#hero-uni-badge").textContent = profile.yearBadge;
  $("#hero-name").textContent = profile.name;
  $("#hero-role").textContent = profile.role;
  $("#hero-tagline").textContent = profile.tagline;
  const heroMonogram = $("#hero-monogram");
  if (heroMonogram) heroMonogram.textContent = profile.initials;
  const heroAvatar = $("#hero-avatar");
  if (heroAvatar && profile.avatarUrl) heroAvatar.src = safeUrl(profile.avatarUrl);
  $("#about-title").textContent = profile.aboutTitle;
  $("#footer-name").textContent = profile.name;
  $("#footer-year").textContent = String(new Date().getFullYear());

  // Rotating hero line
  const rotatingEl = $("#hero-rotating");
  const phrases = profile.rotatingRoles || [];
  if (rotatingEl && phrases.length > 0) {
    let idx = 0;
    rotatingEl.textContent = phrases[0];
    if (phrases.length > 1) {
      setInterval(() => {
        rotatingEl.style.opacity = "0";
        setTimeout(() => {
          idx = (idx + 1) % phrases.length;
          rotatingEl.textContent = phrases[idx];
          rotatingEl.style.opacity = "1";
        }, 280);
      }, 3400);
    }
  }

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
      a.appendChild(socialLogo(s.icon));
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
    const media = el("div", "highlight-media");
    if (h.logo) {
      if (h.logo.includes("seal")) media.classList.add("seal");
      media.appendChild(logoImg(h.logo, h.value, h.monoLogo ? "mono-logo-img" : ""));
    } else if (h.logos && h.logos.length) {
      media.classList.add("multi");
      h.logos.forEach((src) => media.appendChild(logoImg(src, h.value)));
    } else {
      media.classList.add("icon-only");
      media.appendChild(topicIcon(h.icon || "calendar", 20));
    }
    item.appendChild(media);

    const textWrap = el("div");
    textWrap.appendChild(el("span", "highlight-label", h.label));
    textWrap.appendChild(el("span", "highlight-value", h.value));
    item.appendChild(textWrap);
    highlightsCard.appendChild(item);
  });

  /* ------------------------------------------------------------------------
     Render Education (with MIT ADT Seal, Duration & 4-Year Progress Bar)
     ------------------------------------------------------------------------ */
  const educationList = $("#education-list");
  data.education.forEach((edu) => {
    const card = el("article", "timeline-card spotlight-card reveal");

    const headerRow = el("div", "edu-header");
    if (edu.institutionLogo) {
      const logoLink = el("a", "edu-logo-link");
      logoLink.href = safeUrl(edu.institutionUrl || "#education");
      logoLink.target = "_blank";
      logoLink.rel = "noopener noreferrer";
      logoLink.setAttribute("aria-label", `${edu.institution} website`);
      logoLink.appendChild(logoImg(edu.institutionLogo, `${edu.institution} logo`, "edu-logo"));
      headerRow.appendChild(logoLink);
    }

    const headBody = el("div", "edu-heading-body");
    const top = el("div", "timeline-top");
    top.appendChild(el("h3", "timeline-degree", edu.degree));
    if (edu.period) top.appendChild(el("span", "timeline-period", edu.period));
    headBody.appendChild(top);

    const meta = el("div", "timeline-meta");
    meta.appendChild(el("span", "", edu.institution));
    if (edu.currentYear) meta.appendChild(el("span", "timeline-status-badge", edu.currentYear));
    headBody.appendChild(meta);
    headerRow.appendChild(headBody);
    card.appendChild(headerRow);

    card.appendChild(el("p", "timeline-desc", edu.description));

    // Duration & Animated Degree Progress
    if (edu.duration) {
      const box = el("div", "edu-duration-box");
      const dGrid = el("div", "duration-grid");
      [
        { label: "Studied So Far", value: edu.duration.studiedLabel },
        { label: "Remaining", value: edu.duration.remainingLabel },
        { label: "Total Duration", value: edu.duration.totalLabel }
      ].forEach((s) => {
        const tile = el("div", "duration-stat");
        tile.appendChild(el("span", "duration-stat-label", s.label));
        tile.appendChild(el("span", "duration-stat-value", s.value));
        dGrid.appendChild(tile);
      });
      box.appendChild(dGrid);

      const pHead = el("div", "degree-progress-head");
      pHead.appendChild(el("span", "", "B.Tech Journey Progress (2025 – 2029)"));
      pHead.appendChild(el("span", "", `${edu.duration.progressPercent}% Complete`));
      box.appendChild(pHead);

      const track = el("div", "degree-progress-track");
      const fill = el("div", "degree-progress-fill");
      fill.setAttribute("data-progress", String(edu.duration.progressPercent));
      track.appendChild(fill);
      box.appendChild(track);

      if (edu.duration.milestones && edu.duration.milestones.length) {
        const mRow = el("div", "degree-milestones");
        edu.duration.milestones.forEach((m) => {
          const item = el("div", `milestone-item ${m.status}`);
          item.appendChild(el("span", "ms-yr", m.status === "current" ? `${m.year} • Now` : m.year));
          item.appendChild(el("span", "ms-lbl", m.label));
          mRow.appendChild(item);
        });
        box.appendChild(mRow);
      }

      card.appendChild(box);
    }

    if (edu.coursework && edu.coursework.length) {
      const tags = el("div", "tag-row");
      edu.coursework.forEach((c) => {
        const tag = el("span", "tag");
        if (typeof c === "string") {
          tag.textContent = c;
        } else {
          if (c.logo) tag.appendChild(logoImg(c.logo, c.name));
          else if (c.icon) tag.appendChild(topicIcon(c.icon, 14));
          tag.appendChild(el("span", "", c.name));
        }
        tags.appendChild(tag);
      });
      card.appendChild(tags);
    }

    educationList.appendChild(card);
  });

  /* ------------------------------------------------------------------------
     Render Skills with Brand Logos & Category Filter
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
      const card = el("article", "skill-card spotlight-card reveal visible");
      const heading = el("h3", "skill-category");

      const left = el("span", "skill-cat-left");
      const iconBox = el("span", "skill-cat-icon");
      iconBox.appendChild(topicIcon(group.icon || "code", 16));
      left.appendChild(iconBox);
      left.appendChild(el("span", "", group.category));
      heading.appendChild(left);
      heading.appendChild(el("span", "skill-count", `${group.items.length} skills`));
      card.appendChild(heading);

      const grid = el("div", "skill-items-grid");
      group.items.forEach((skill) => {
        const name = typeof skill === "string" ? skill : skill.name;
        const chip = el("div", "skill-chip");
        const media = el("div", "skill-chip-media");
        if (typeof skill === "object" && skill.logo) {
          media.appendChild(logoImg(skill.logo, name));
        } else {
          media.appendChild(topicIcon((typeof skill === "object" && skill.icon) || "code", 17));
        }
        chip.appendChild(media);

        const body = el("div");
        body.appendChild(el("span", "skill-chip-name", name));
        if (typeof skill === "object" && skill.level) {
          body.appendChild(el("span", "skill-chip-level", skill.level));
        }
        chip.appendChild(body);
        grid.appendChild(chip);
      });
      card.appendChild(grid);
      skillsGrid.appendChild(card);
    });
    bindSpotlightCards();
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
     Render Projects with Emblem Logos, Category Filter & Modal
     ------------------------------------------------------------------------ */
  const projectFilters = $("#project-filters");
  const projectsGrid = $("#projects-grid");
  const projectCategories = ["All", ...new Set(data.projects.map((p) => p.category))];

  const modal = $("#project-modal");
  const modalClose = $("#modal-close");
  let lastFocused = null;

  function openModal(project) {
    lastFocused = document.activeElement;
    const emblem = $("#modal-emblem");
    emblem.innerHTML = "";
    emblem.appendChild(topicIcon(project.logoIcon || "code", 24));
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
      const card = el("article", "project-card spotlight-card reveal visible");
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `View details for ${proj.title}`);

      const banner = el("div", "project-banner");
      banner.setAttribute("data-accent", proj.accent || "cobalt");

      const emblem = el("div", "project-emblem");
      emblem.appendChild(topicIcon(proj.logoIcon || "code", 26));
      banner.appendChild(emblem);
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
      footer.appendChild(el("span", "details-hint", "View Details →"));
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
    bindSpotlightCards();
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
     Render Achievements with Cisco & MIT ADT / Python Logos
     ------------------------------------------------------------------------ */
  const achievementsGrid = $("#achievements-grid");
  data.achievements.forEach((ach) => {
    const card = el("article", "achievement-card spotlight-card reveal");

    const logoBar = el("div", "achievement-logo-bar");
    const logos = el("div", "achievement-logos");
    if (ach.issuerLogo) {
      const box = el("div", "issuer-logo-box");
      box.appendChild(logoImg(ach.issuerLogo, ach.issuer, "mono-logo-img"));
      logos.appendChild(box);
    }
    if (ach.secondaryLogo) {
      const sec = el("div", "secondary-logo-box");
      sec.appendChild(logoImg(ach.secondaryLogo, `${ach.title} badge`));
      logos.appendChild(sec);
    }
    logoBar.appendChild(logos);

    const top = el("div", "achievement-top");
    top.appendChild(el("span", "achievement-badge", ach.category));
    top.appendChild(el("span", "achievement-year", ach.year));
    logoBar.appendChild(top);
    card.appendChild(logoBar);

    const body = el("div");
    body.appendChild(el("h3", "achievement-title", ach.title));
    body.appendChild(el("p", "achievement-issuer", ach.issuer));
    body.appendChild(el("p", "achievement-desc", ach.description));
    card.appendChild(body);

    if (ach.certificateUrl) {
      const cert = el("a", "text-link achievement-link", "View Certificate (PDF) ↗");
      cert.href = safeUrl(ach.certificateUrl);
      cert.target = "_blank";
      cert.rel = "noopener noreferrer";
      card.appendChild(cert);
    }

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
    mailto: "Currently in direct-email mode: submitting opens your email app with the message pre-filled."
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
    setStatus("info", "Your email app has been opened with your message ready to send.");
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const honeypot = form.elements["bot-field"];
    if (honeypot && honeypot.value) return;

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
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ access_key: formConfig.web3formsKey, ...values })
        });
        const json = await res.json();
        if (!res.ok || !json.success) throw new Error(json.message || "Submission failed.");
      } else if (provider === "formspree") {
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
      setStatus("error", `Could not send automatically (${err.message}). Email me at ${profile.email}.`);
    } finally {
      submitBtn.disabled = false;
      submitLabel.textContent = "Send Message";
    }
  });

  /* ------------------------------------------------------------------------
     Interactive Spotlight Hover Glow & Hero 3D Tilt
     ------------------------------------------------------------------------ */
  function bindSpotlightCards() {
    $$(".spotlight-card").forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }
  bindSpotlightCards();

  const tiltCard = $("#hero-tilt-card");
  if (tiltCard && window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
    tiltCard.addEventListener("pointermove", (e) => {
      const rect = tiltCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      tiltCard.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });
    tiltCard.addEventListener("pointerleave", () => {
      tiltCard.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal & Degree Progress Animation
     ------------------------------------------------------------------------ */
  const revealEls = $$(".reveal");
  const progressBars = $$(".degree-progress-fill");

  function fillProgress(node) {
    const pct = node.getAttribute("data-progress");
    if (pct) node.style.width = `${pct}%`;
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            $$(".degree-progress-fill", entry.target).forEach(fillProgress);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((node) => observer.observe(node));
  } else {
    revealEls.forEach((node) => node.classList.add("visible"));
    progressBars.forEach(fillProgress);
  }
})();
