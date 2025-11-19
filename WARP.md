# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Overview

This repository is a static single-page marketing site for **Elite Sports Academy**, implemented with plain HTML, CSS, and JavaScript:

- `index.html` – single-page layout, sections wired via in-page anchors
- `styles.css` – design system (CSS variables), layout, components, responsive behavior, and scroll/hover animations
- `script.js` – DOM behavior for navigation, scroll animations, gallery lightbox, testimonial slider, and contact form validation

There is currently **no package manager, build step, backend, or test framework** configured.

## Running and developing locally

Because this is a static site, you can work directly with the three top-level files:

- Main entry point: `index.html`
- Linked assets: `styles.css`, `script.js`

Typical ways to preview the site during development:

- Open `index.html` directly in a browser from this directory, or
- Serve the folder via a simple static HTTP server (e.g. `npx serve .` or `python -m http.server`) and open `http://localhost:PORT/` in a browser.

There are no defined commands for build, lint, or tests in this repo; if you introduce tooling (e.g. a JS bundler or CSS preprocessor), document the new commands here.

## High-level frontend structure

### Page layout (`index.html`)

Sections are laid out as a single-page scroll experience, with navigation links pointing to section IDs:

- `#hero` – hero banner with CTA
- `#about` – academy description and feature image card
- `#programs` – grid of sports programs as reusable `.card` components
- `#coaches` – coach cards with avatar circles and simple icon placeholders
- `#gallery` – image grid backed by remote image URLs and a JS-powered lightbox
- `#testimonials` – testimonial slider, advanced styling in CSS and logic in JS
- `#contact` – contact form with client-side validation and success message handling
- Footer – academy branding, quick links, social icons, and dynamic year element (`#year`)

Navigation:

- Top sticky nav (`#navbar`) with `.nav-links` for desktop
- Mobile menu toggled by `#navToggle`, sharing the same list (`.nav-links`) with open/close state controlled via a CSS class

Many interactive elements rely on `data-` attributes:

- `data-animate` / `data-delay` control scroll animations
- `data-full` on `.gallery-item` elements binds each tile to its full image URL for the lightbox

### JavaScript behavior (`script.js`)

Key patterns and modules:

- Utility selectors: `$` and `$$` wrap `querySelector` / `querySelectorAll` and are used throughout; prefer reusing these helpers.
- Sticky navbar: scroll listener toggles `.scrolled` on `#navbar` when `window.scrollY > 40`.
- Mobile navigation:
  - `#navToggle` toggles `.open` on `.nav-links` to show/hide the mobile menu.
  - Clicks on links inside `.nav-links` auto-close the menu on small screens.
- Smooth scrolling: all anchor tags with `href` starting with `#` are intercepted to scroll smoothly to the target section.
- Scroll-based reveal animations:
  - Elements with `data-animate` are observed via `IntersectionObserver`.
  - When in view, optional `data-delay` is applied as `transition-delay`, and `.in-view` is added; CSS defines animation styles.
- Gallery lightbox:
  - Click delegation on `#galleryGrid` picks `.gallery-item`, reads its `data-full`, sets `#lightboxImage.src`, and opens `#lightbox`.
  - `#lightboxClose`, backdrop clicks, and `Escape` key all close the lightbox and clear the image.
- Testimonial slider:
  - Slides are `.testimonial` elements inside `#testimonialTrack`.
  - Dots are generated dynamically in `#testimonialDots`; clicking a dot or waiting for the interval updates `currentSlide` and applies a `translateX` transform.
  - Auto-advance runs every 5 seconds; manual navigation restarts the timer.
- Contact form validation:
  - `#contactForm` is validated on blur and on submit using the `validators` object (per-field functions for `name`, `email`, `phone`, `message`).
  - Errors are displayed in `.error-message` elements within `.form-group`, and invalid inputs receive the `.error` class.
  - On successful submit, the form is reset and a success message is written into `#formSuccess`; there is no network request.
- Footer year: `#year` is populated with `new Date().getFullYear()` on load.

When modifying behavior, keep these coupling points in mind:

- Class/ID names in HTML are tightly coupled to selectors in `script.js` and to styling in `styles.css`.
- `data-animate` and `data-delay` attributes drive both JS and CSS; avoid renaming or removing them without updating both places.
- The gallery relies on remote image URLs in HTML; if you move to local assets, update both the `data-full` attributes and any corresponding CSS.

### Styling and theming (`styles.css`)

`styles.css` is organized around a design system:

- CSS custom properties (`:root`) define colors, radii, shadows, and transitions used across components.
- Layout utilities: `.container`, `.section`, and grid-based section layouts (e.g. `.about-grid`, `.card-grid`, `.coach-grid`, `.gallery-grid`, `.contact-grid`, `.footer-grid`).
- Components: `.navbar`, `.hero`, `.card`, `.coach-card`, `.gallery-item`, `.testimonial-slider`, `.contact-form-wrapper`, `.footer`, etc.
- Interaction states: hover effects, scroll-in animations via `[data-animate]` and `.in-view`, and responsive behavior with `@media` queries at 960px, 768px, and 520px.

If you add new sections or components, prefer reusing the existing tokens (variables, radii, shadows) and the grid/section patterns so the design stays consistent.
