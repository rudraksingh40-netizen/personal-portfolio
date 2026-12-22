# Rudra Alok Kumar Singh — Personal Portfolio

A clean, interactive, glassmorphic personal portfolio website built with semantic **HTML5**, **CSS3**, and **Vanilla JavaScript** — featuring interactive 3D-inspired backgrounds (inspired by [MAXIMUS UI 3D](https://maximus-ui.kirxa.in/backgrounds)), official logos, and **Netlify Forms** contact delivery.

- **Live Website:** https://rudra-portfolio-2026.netlify.app
- **GitHub Repository:** https://github.com/rudraksingh40-netizen/personal-portfolio

## What's Inside

- **Interactive 3D Backgrounds** — Switch live between **3D Network**, **Starfield**, **Nebula**, **Infinite Grid**, and **Minimal** (respects Light/Dark mode & `prefers-reduced-motion`)
- **Introduction (Hero & About)** — Rotating focus tagline, 3D tilt hero card with floating **MIT ADT**, **Python**, **C**, and **Cisco** logo chips
- **Education** — Second Year (SY) B.Tech CSE at **MIT Art, Design & Technology University, Pune (2025 – 2029)** with official university seal, duration breakdown (`~1.5 yrs studied` / `~2.5 yrs remaining` / `4 yrs total`), and animated degree progress bar
- **Skills** — Logo-backed cards for **Python**, **C**, **DSA**, **OOP**, **DBMS**, **Operating Systems**, and **Software Engineering** with category filters
- **Projects** — *SwasthyaBandhu* and *Unavailability of Charging Slots in Public Spaces* with custom emblems and detail modal
- **Achievements & Certifications** — **Cisco Networking Academy** *Python Essentials 1 & 2* with official brand logos and downloadable PDF certificates
- **Contact Form** — Client-side validation, spam honeypot, copy-to-clipboard email, and **Netlify Forms** integration

## Project Structure

```text
personal-portfolio/
├── index.html                        # Semantic HTML, background layers & Netlify contact form
├── css/
│   └── styles.css                    # Glassmorphic design system, spotlight hover & themes
├── js/
│   ├── config.js                     # Centralized portfolio data & form provider config
│   ├── backgrounds.js                # Interactive 3D canvas & nebula background engine
│   └── app.js                        # Rendering, filters, modal, tilt, progress & form logic
├── assets/
│   ├── logos/                        # MIT ADT seal, Python, C, Cisco, GitHub & LinkedIn logos
│   └── certificates/                 # Cisco Python Essentials 1 & 2 PDF certificates
├── netlify.toml                      # Netlify static hosting & security headers
├── .github/workflows/deploy.yml      # GitHub Pages auto-deploy workflow
└── .gitignore
```

## Run Locally

Open [`index.html`](index.html) directly in any browser — no build step required.
