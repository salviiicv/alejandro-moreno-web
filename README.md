# Alejandro Moreno Web

![Version](https://img.shields.io/badge/version-0.4.0-blue)
![Framework](https://img.shields.io/badge/framework-Astro-purple)
![Language](https://img.shields.io/badge/language-TypeScript-green)
![Platform](https://img.shields.io/badge/platform-Web-orange)

A modern website for a personal training business,
developed with Astro, TypeScript and modular CSS.

## Overview

The project focuses on transforming an existing website
into a maintanable, component-based architecture with
an emphasis on performance, accessibility and reliability.

## Features

### Website Architecture

- Reusable Astro components
- Shared layout and global design system.
- Modular component styles.
- Centralized TypeScript content management.
- Locally hosted typography.

### Website Content

- Responsive navigation.
- Hero section.
- Training methodology and specialties.
- Client testimonials.
- Personal introduction.
- Online and home training plans.
- Assessment and contact sections.
- Footer and mobile contact button.

### Functionality

- WhatsApp contact integration.
- Configurable contact messages.
- Click-to-load YouTube video embeds.
- Optimized WebP image generation.
- Initial responsive layouts.
- Reduced-motion support in selected components.

### Interactivity and Animations

- Dynamic navigation on scroll.
- Active section highlighting.
- Accessible current-section indicators.
- Reading progress bar.
- Reusable scroll-triggered animations.
- Subtle desktop image parallax.
- Reduced-motion preference support.
- Frame-scheduled scroll updated.

### Visual Refinement and Accessibility

- Optimized local video thumbnails.
- Redesigned testimonial cards.
- Progressive enhancement for video playback.
- Navigation fallback without JavaScript.
- Accessible skip-to-content link.
- Improved keyboard navigation.
- Responsible layout validation.
- Color contrast review.
- Custom SVG favicon.
- Typography and spacing refinements.

## Technology Stack

- Astro.
- TypeScript.
- CSS.
- Node.js and npm.
- Fontsource.
- Git.

## Requirements

- Node.js 22.23.4 or compatible newer version.
- npm.
- Git.

## Installation

Install the project dependencies:

```bash
npm ci
```

## Configuration

The project uses environment variables for contact
configuration.

On a fresh installation, create a local `.env` file
from the provided `.env.example` template.

| Variable | Description |
| PUBLIC_WHATSAPP_NUMBER | International WhatsApp number using digits only |

The local environment file is excluded from Git.

The configured contact number is public information
and is included in the generated contact links.

## Usage

Start the development server:

```bash
npm run dev
```

Run static code validation:

```bash
npm run check
```

Generate the production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
alejandro-moreno-web/
├── docs/
│   ├── accessibility-review.md
│   └── dependency-audit.md
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── alejandro-moreno.jpg
│   │   └── testimonials/
│   │       ├── ale.jpg
│   │       ├── mario.jpg
│   │       └── pilar.jpg
│   ├── components/
│   │   ├── About.astro
│   │   ├── Contact.astro
│   │   ├── ContactButton.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── Icon.astro
│   │   ├── Method.astro
│   │   ├── Navbar.astro
│   │   ├── Offer.astro
│   │   ├── Plans.astro
│   │   ├── Problems.astro
│   │   ├── ScrollProgress.astro
│   │   ├── SectionDivider.astro
│   │   ├── Services.astro
│   │   ├── StickyContact.astro
│   │   ├── Testimonials.astro
│   │   └── VideoEmbed.astro
│   ├── data/
│   │   ├── contact.ts
│   │   ├── method.ts
│   │   ├── navigation.ts
│   │   ├── plans.ts
│   │   ├── problems.ts
│   │   ├── services.ts
│   │   └── testimonials.ts
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   └── index.astro
│   ├── scripts/
│   │   ├── navigation.ts
│   │   ├── parallax.ts
│   │   ├── reveal.ts
│   │   ├── scroll-progress.ts
│   │   └── video-embed.ts
│   ├── styles/
│   │   ├── animations.css
│   │   └── global.css
│   └── env.d.ts
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
├── tsconfig.json
└── README.md
```

## Security and Limitations

Dependency audit findings are documented in the
[Dependency Audit](docs/dependency-audit.md).

External video content is loaded after user interaction.
Video thumbnails are hosted locally.

Manual accessibility validation is documented in the
[Accessbility Review](docs/accessibility-review.md)

The review does not constitute a complete WCAG
compliance assessment.

SEO, privacy, dependency security review and automated
accessibility testing remain pending.

The current version is not intended for production
deployment.

## Roadmap

- [x] Astro project initialization.
- [x] TypeScript configuration.
- [x] Base layout.
- [x] Global design system.
- [x] Local font integration.
- [x] Static analysis.
- [x] Production build validation.
- [x] Component-based website migration.
- [x] Centralized contact management.
- [x] WhatsApp contact integration.
- [x] Image optimization.
- [x] Click-to-load video integration.
- [x] Interactive functionality and animations.
- [x] Reading progress and active session navigation.
- [x] Scroll-triggered animations and image parallax.
- [x] Visual refinement.
- [x] Redesigned video preview.
- [x] Responsive design and manual accessibility validation.
- [x] Progressive enhancement.
- [x] Custom favicon.
- [ ] Automated accessibility testing.
- [ ] SEO and security improvements.
- [ ] Automated testing.
- [ ] Continuous integration.
- [ ] Technical documentation.
- [ ] Production deployment.

## Author

**Salvador Caro**

Developed by salviiicv.

Systems and Network Administration (ASIR) student.

## License

Public redistribution and licensing of client-specific
content and assets are subject to permission.