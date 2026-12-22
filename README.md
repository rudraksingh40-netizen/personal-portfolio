# Rudra Alok Kumar Singh — Personal Portfolio

A clean, responsive personal portfolio website built with semantic **HTML5**, **CSS3**, and **Vanilla JavaScript**. Hosted on **Netlify** with **Netlify Forms** for contact submissions.

- **Live Website:** https://rudra-portfolio-2026.netlify.app
- **GitHub Repository:** https://github.com/rudraksingh40-netizen/personal-portfolio

## Sections

- **Introduction (Hero & About)** — Overview, academic focus, highlights, and quick stats
- **Education** — B.Tech in Computer Science Engineering at MIT Art, Design & Technology University, Pune
- **Skills** — Programming languages and core CS subjects with category filters
- **Projects** — *SwasthyaBandhu* and *Unavailability of Charging Slots in Public Spaces* with interactive detail modal
- **Achievements & Certifications** — Cisco Networking Academy *Python Essentials 1* and *Python Essentials 2* (with PDF certificates)
- **Contact Form** — Client-side validation, spam honeypot, copy-to-clipboard email, and **Netlify Forms** integration

## Project Structure

```text
personal-portfolio/
├── index.html                        # Semantic HTML & Netlify-ready contact form
├── css/
│   └── styles.css                    # Design system, light/dark themes, responsive layout
├── js/
│   ├── config.js                     # Centralized portfolio data & form provider config
│   └── app.js                        # Dynamic rendering, filters, modal, theme, contact form
├── assets/
│   └── certificates/                 # Cisco Python Essentials 1 & 2 PDF certificates
├── netlify.toml                      # Netlify static hosting & security headers
├── .github/workflows/deploy.yml      # GitHub Pages auto-deploy workflow
└── .gitignore
```

## Updating Content

Edit [`js/config.js`](js/config.js) to update profile details, education, skills, projects, or achievements.

## Contact Form Setup

The live site uses **Netlify Forms** (`contactForm.provider: "netlify"` in `js/config.js`). Submissions are stored in the Netlify dashboard under **Forms** — enable email notifications under **Forms → Submission notifications** to receive messages directly in your inbox.

## Run Locally

Open [`index.html`](index.html) directly in any browser — no build step or server required.
