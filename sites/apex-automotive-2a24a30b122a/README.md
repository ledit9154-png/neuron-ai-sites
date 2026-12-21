# APEX AUTOMOTIVE | Premium Interactive Car Configurator & Portfolio

APEX AUTOMOTIVE is a state-of-the-art interactive hypercar configuration and brand experience built with HTML5, CSS3, JavaScript, Three.js, and GSAP ScrollTrigger.

## Features

- **Cinematic Dark Theme**: Crafted with deep obsidian and graphite tones, neon orange accents, glassmorphic UI, and fluid typography.
- **Interactive 3D Studio (Three.js)**: Rotate, inspect, and customize the hypercar mesh with real-time paint swatches and wheel options.
- **Bespoke Configurator**: Fully interactive trim packages, interior leather, performance addons, and real-time total price calculation.
- **Saved Configurations**: Save and manage bespoke configurations using browser LocalStorage.
- **Performance Telemetry**: Animated numerical counters and comprehensive technical specifications.
- **Visual Archive Gallery**: High-resolution photography gallery with full-screen lightbox viewing.
- **Private Concierge Form**: Client inquiry form with success notification feedback.

## Launch Instructions

1. Open `index.html` in any modern web browser or serve locally using a static server:
   ```bash
   python3 -m http.server 8000
   ```
2. Navigate to `http://localhost:8000`.

## Technical Architecture

- `index.html`: Semantic markup and structure.
- `css/style.css`: Design tokens, responsive grid layouts, and smooth micro-interactions.
- `js/app.js`: Three.js 3D viewport controller, configurator state engine, modal handler, and GSAP animations.