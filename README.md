# Nakul Krishna MR — Developer Portfolio

A minimalist, responsive personal developer portfolio built exclusively with **HTML5**, **CSS3**, and **vanilla JavaScript** — with zero frameworks, external libraries, or external image dependencies.

## Structure

```text
portfolio/
├── index.html      # Semantic HTML5 document and portfolio content
├── css/
│   └── style.css   # Black & bronze design system, layout, and animations
├── js/
│   └── script.js   # Interactive UI, IntersectionObserver reveals, and form logic
└── README.md       # Project documentation
```

## Design System

- **Primary Background:** `#000000`
- **Bronze Accent:** `#948166`
- **Light Text:** `#c8c8c8`
- **Secondary Accent (Taupe):** `#ada08d`

## Features

- Fixed navigation bar with active section tracking, animated underline indicator, availability badge (`OPEN TO OPPORTUNITIES`), and animated mobile drawer.
- Hero section with CSS geometric accents, outlined watermark typography, rotating circular SVG badge, animated bronze divider, and desktop-only subtle custom cursor.
- About, Technical Arsenal (with category filtering and interactive tags), Professional Experience timeline, Expandable Selected Work card (`IND RAIL HELP`), Education timeline, Languages & Soft Skills, and Contact section.
- Static-safe contact form using `mailto:` with inline validation and a direct copy-draft fallback, plus one-click Clipboard API email copy.
- Accessible keyboard navigation, ARIA attributes, semantic landmarks, and full `prefers-reduced-motion` support.

## Local Preview

Open `index.html` directly in a browser, or serve locally with Python:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customising Placeholders

- **Experience Responsibilities:** In `index.html`, locate the commented `timeline-card__details` list inside `#experience` to add verified responsibilities or tenure dates later.
- **Project Links (`IND RAIL HELP`):** In `index.html`, locate the `EDITABLE PROJECT LINKS PLACEHOLDER` comment inside `#project-01-details` to uncomment and add public GitHub or live demo URLs when available.
