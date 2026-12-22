/**
 * Interactive 3D Background Engine
 * Inspired by MAXIMUS UI 3D (https://maximus-ui.kirxa.in/backgrounds)
 * Modes: "network" | "starfield" | "nebula" | "grid" | "off"
 */
(() => {
  "use strict";

  const STORAGE_KEY = "portfolio-bg-mode";
  const MODES = [
    { id: "network", label: "3D Network" },
    { id: "starfield", label: "Starfield" },
    { id: "nebula", label: "Nebula" },
    { id: "grid", label: "Infinite Grid" },
    { id: "off", label: "Minimal" }
  ];

  const reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const canvas = document.getElementById("bg-canvas");
  const nebulaLayer = document.getElementById("bg-nebula");
  if (!canvas || !nebulaLayer) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let rafId = null;
  let mode = localStorage.getItem(STORAGE_KEY) || (reducedMotion ? "nebula" : "network");
  if (!MODES.some((m) => m.id === mode)) mode = "network";

  const mouse = { x: 0, y: 0, tx: 0, ty: 0, active: false };
  let time = 0;

  /* Theme-aware color tokens */
  function palette() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    return dark
      ? {
          node: "rgba(96, 165, 250, 0.85)",
          nodeAlt: "rgba(45, 212, 191, 0.85)",
          lineRGB: "96, 165, 250",
          starRGB: "226, 232, 240",
          starTintRGB: "96, 165, 250",
          gridRGB: "96, 165, 250",
          gridAccentRGB: "45, 212, 191",
          lineAlpha: 0.24
        }
      : {
          node: "rgba(37, 99, 235, 0.72)",
          nodeAlt: "rgba(15, 118, 110, 0.7)",
          lineRGB: "37, 99, 235",
          starRGB: "30, 58, 138",
          starTintRGB: "15, 118, 110",
          gridRGB: "37, 99, 235",
          gridAccentRGB: "15, 118, 110",
          lineAlpha: 0.16
        };
  }

  /* 3D Network nodes */
  let nodes = [];
  function initNodes() {
    const count = Math.min(72, Math.max(32, Math.floor((width * height) / 22000)));
    nodes = Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * width * 1.15,
      y: (Math.random() - 0.5) * height * 1.15,
      z: Math.random() * 600 - 300,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      vz: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1.4,
      alt: i % 3 === 0
    }));
  }

  /* 3D Starfield */
  let stars = [];
  function initStars() {
    const count = Math.min(220, Math.max(100, Math.floor((width * height) / 6800)));
    stars = Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * 2000,
      y: (Math.random() - 0.5) * 2000,
      z: Math.random() * 1600 + 80,
      tint: i % 5 === 0
    }));
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initNodes();
    initStars();
  }

  function renderNetwork(p) {
    const fov = 560;
    const cx = width / 2;
    const cy = height / 2;
    const rotY = mouse.x * 0.18 + Math.sin(time * 0.18) * 0.06;
    const rotX = mouse.y * 0.12 + Math.cos(time * 0.14) * 0.04;
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    const projected = [];
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!reducedMotion) {
        n.x += n.vx;
        n.y += n.vy;
        n.z += n.vz;
        const bx = width * 0.6;
        const by = height * 0.6;
        if (n.x < -bx || n.x > bx) n.vx *= -1;
        if (n.y < -by || n.y > by) n.vy *= -1;
        if (n.z < -320 || n.z > 320) n.vz *= -1;
      }
      // 3D rotation around origin
      const rx = n.x * cosY - n.z * sinY;
      const rz1 = n.x * sinY + n.z * cosY;
      const ry = n.y * cosX - rz1 * sinX;
      const rz = n.y * sinX + rz1 * cosX;

      const depth = fov / (fov + rz + 360);
      if (depth <= 0) continue;
      projected.push({
        sx: cx + rx * depth,
        sy: cy + ry * depth,
        r: n.r * depth * 1.4,
        d: depth,
        alt: n.alt
      });
    }

    // Connections
    const maxDist = Math.min(185, Math.max(115, width / 8.5));
    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      for (let j = i + 1; j < projected.length; j++) {
        const b = projected[j];
        const dx = a.sx - b.sx;
        const dy = a.sy - b.sy;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * p.lineAlpha * Math.min(a.d, b.d) * 1.5;
          ctx.strokeStyle = `rgba(${p.lineRGB}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = Math.max(0.5, Math.min(a.d, b.d) * 0.9);
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }
    }

    // Nodes
    for (let i = 0; i < projected.length; i++) {
      const pt = projected[i];
      ctx.fillStyle = pt.alt ? p.nodeAlt : p.node;
      ctx.globalAlpha = Math.min(1, 0.25 + pt.d * 0.72);
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, Math.max(1, pt.r), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function renderStarfield(p) {
    const cx = width / 2 + mouse.x * 110;
    const cy = height / 2 + mouse.y * 80;
    const speed = reducedMotion ? 0 : 2.8;
    const fov = 420;

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const prevZ = s.z;
      s.z -= speed;
      if (s.z <= 20) {
        s.x = (Math.random() - 0.5) * 2000;
        s.y = (Math.random() - 0.5) * 2000;
        s.z = 1600;
        continue;
      }

      const sx = cx + (s.x / s.z) * fov;
      const sy = cy + (s.y / s.z) * fov;
      const px = cx + (s.x / prevZ) * fov;
      const py = cy + (s.y / prevZ) * fov;

      if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) continue;

      const t = 1 - s.z / 1600;
      const alpha = Math.min(0.82, Math.max(0.06, t * 0.85));
      const rgb = s.tint ? p.starTintRGB : p.starRGB;
      const r = Math.max(0.7, t * 2.4);

      ctx.strokeStyle = `rgba(${rgb}, ${(alpha * 0.65).toFixed(3)})`;
      ctx.lineWidth = r;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(sx, sy);
      ctx.stroke();

      ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, r * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function renderGrid(p) {
    const horizonY = height * 0.44 + mouse.y * 28;
    const vanishX = width / 2 + mouse.x * 90;
    const maxLines = 22;
    const speed = reducedMotion ? 0 : 0.42;
    const offset = (time * speed) % 1;

    // Soft horizon glow
    const grad = ctx.createRadialGradient(vanishX, horizonY, 10, vanishX, horizonY, width * 0.52);
    grad.addColorStop(0, `rgba(${p.gridAccentRGB}, 0.16)`);
    grad.addColorStop(0.45, `rgba(${p.gridRGB}, 0.06)`);
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Vertical perspective rays
    for (let i = -maxLines; i <= maxLines; i++) {
      const spread = i * (width / 10);
      const alpha = Math.max(0.04, 0.24 - Math.abs(i) * 0.008);
      ctx.strokeStyle = `rgba(${p.gridRGB}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = i === 0 ? 1.4 : 0.85;
      ctx.beginPath();
      ctx.moveTo(vanishX, horizonY);
      ctx.lineTo(vanishX + spread * 1.9, height + 20);
      ctx.stroke();
    }

    // Horizontal flowing depth lines
    const rows = 18;
    for (let r = 0; r < rows; r++) {
      const t = (r + offset) / rows;
      const eased = t * t;
      const y = horizonY + eased * (height - horizonY + 10);
      const alpha = Math.min(0.28, eased * 0.34);
      ctx.strokeStyle = `rgba(${p.gridRGB}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 0.7 + eased * 0.8;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  }

  function frame() {
    if (document.hidden || mode === "off" || mode === "nebula") {
      rafId = null;
      return;
    }

    mouse.x += (mouse.tx - mouse.x) * 0.06;
    mouse.y += (mouse.ty - mouse.y) * 0.06;
    time += 0.016;

    ctx.clearRect(0, 0, width, height);
    const p = palette();

    if (mode === "network") renderNetwork(p);
    else if (mode === "starfield") renderStarfield(p);
    else if (mode === "grid") renderGrid(p);

    rafId = requestAnimationFrame(frame);
  }

  function applyMode(next) {
    mode = next;
    localStorage.setItem(STORAGE_KEY, mode);
    document.documentElement.setAttribute("data-bg-mode", mode);

    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    ctx.clearRect(0, 0, width, height);

    nebulaLayer.classList.toggle("active", mode === "nebula" || mode === "network");
    nebulaLayer.classList.toggle("strong", mode === "nebula");

    document.querySelectorAll("[data-bg-option]").forEach((btn) => {
      const active = btn.getAttribute("data-bg-option") === mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (mode === "network" || mode === "starfield" || mode === "grid") {
      frame();
    }
  }

  /* Build interactive switcher widget */
  function mountSwitcher() {
    const host = document.getElementById("bg-switcher");
    if (!host) return;

    const toggle = host.querySelector(".bg-switcher-toggle");
    const menu = host.querySelector(".bg-switcher-menu");
    const currentLabel = host.querySelector("#bg-current-label");
    if (!toggle || !menu || !currentLabel) return;

    MODES.forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `bg-option${m.id === mode ? " active" : ""}`;
      btn.setAttribute("data-bg-option", m.id);
      btn.setAttribute("aria-pressed", String(m.id === mode));
      btn.textContent = m.label;
      btn.addEventListener("click", () => {
        applyMode(m.id);
        currentLabel.textContent = m.label;
        host.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
      menu.appendChild(btn);
    });

    const activeObj = MODES.find((m) => m.id === mode) || MODES[0];
    currentLabel.textContent = activeObj.label;

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = host.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", (e) => {
      if (!host.contains(e.target)) {
        host.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Listeners */
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener(
    "pointermove",
    (e) => {
      mouse.tx = (e.clientX / Math.max(1, width)) * 2 - 1;
      mouse.ty = (e.clientY / Math.max(1, height)) * 2 - 1;
      mouse.active = true;
    },
    { passive: true }
  );
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && (mode === "network" || mode === "starfield" || mode === "grid")) {
      if (!rafId) frame();
    }
  });

  resize();
  mountSwitcher();
  applyMode(mode);
})();
