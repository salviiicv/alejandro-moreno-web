# Alejandro Moreno Web

![Version](https://img.shields.io/badge/version-0.7.0-blue)
![Framework](https://img.shields.io/badge/framework-Astro-purple)
![Language](https://img.shields.io/badge/language-TypeScript-green)
![Platform](https://img.shields.io/badge/platform-Web-orange)
![Tests](https://img.shields.io/badge/tests-54%20passed-brightgreen)

A modern website for a personal training business,
developed with Astro, TypeScript and modular CSS.

## Overview

The project focuses on transforming an existing website
into a maintainable, component-based architecture with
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
- Frame-scheduled scroll updates.

### Visual Refinement and Accessibility

- Optimized local video thumbnails.
- Redesigned testimonial cards.
- Progressive enhancement for video playback.
- Navigation fallback without JavaScript.
- Accessible skip-to-content link.
- Improved keyboard navigation.
- Responsive layout validation.
- Color contrast review.
- Custom SVG favicon.
- Typography and spacing refinements.

### Search Engine Optimization

- Centralized site metadata.
- Local service area information.
- Open Graph and Twitter metadata.
- JSON-LD structured data.
- Conditional canonical URLs.
- Automatic XML sitemap generation.
- Dynamic robots.txt generation.
- Configurable search engine indexing.

### Privacy and Security

- Explicit consent before loading YouTube players.
- External player dismissal and thumbnail restoration.
- Conditional assessment questionnaire integration.
- Reusable legal page layout.
- Draft legal notice, privacy and cookie policies.
- Hash-based Content Security Policy.
- Restricted external resource loading.
- HTTP security headers in local preview.
- Documented dependency security findings.

### Automated Testing and Quality Assurance

- End-to-end testing with Playwright.
- Chromium and Firefox compatibility testing.
- Automated accessibility validation with axe-core.
- Responsive layout regression testing.
- Security, privacy and SEO regression testing.
- 27 test cases and 54 test executions.
- Lighthouse performance auditing.
- Mobile layout stability optimization.
- GitHub Actions continuous integration workflow.

## Technology Stack

- Astro.
- TypeScript.
- CSS.
- Node.js and npm.
- Fontsource.
- Git.
- Vercel (private staging).
- Playwright.
- axe-core.
- Lighthouse.
- GitHub Actions.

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

### Environment Variables

Create a local `.env` file from the provided
`.env.example` template to configure the contact number.

| Variable | Description |
|----------|-------------|
| PUBLIC_WHATSAPP_NUMBER | International WhatsApp number using digits only |
| SITE_URL | Optional production HTTPS origin |

`PUBLIC_WHATSAPP_NUMBER` is read from the project
environment file.

`SITE_URL` must be configured as a system environment
variable or through the hosting platform's build environment.

The local environment file is excluded from Git.

The configured contact number is public information
and is included in the generated contact links.

### Website Configuration

| File | Purpose |
|------|---------|
| src/data/site.ts | Site metadata and indexing policy |
| src/data/structured-data.ts | JSON-LD structured data |
| src/data/contact.ts | Contact messages and WhatsApp links |
| src/data/assessment.ts | Assessment questionnaire configuration |
| astro.config.mjs | Astro, sitemap and security configuration |

Search engine indexing and the assessment questionnaire
remain disabled during private development.

The production domain has not been configured yet.

Additional SEO configuration details are available in
the [SEO Documentation](docs/seo-configuration.md).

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

## Testing and Performance

Install the required Playwright browsers:

```bash
npx playwright install chromium firefox
```

Run the automated test suite:

```bash
npm run test:e2e
```

Open the HTML test report:

```bash
npx playwright show-report
```

### Automated Validation

| Validation | Result |
|------------|--------|
| Static analysis | 53 files checked |
| Errors | 0 |
| Warnings | 0 |
| Test cases | 27 |
| Test executions | 54 passed |
| Browsers | Chromium and Firefox |

### Lighthouse Results

| Category | Mobile Score |
|----------|-------------:|
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 66 |

The Cumulative Layout Shift was reduced from 0.196
to 0.018 by optimizing mobile navigation initialization.

Results were obteined from a local production build
on December 23, 2026.

The SEO score is intentionally affected by the noindex
directive used during pre-production development.

See the [Testing Documentation](docs/testing.md)
for test coverage, validation results and limitations.

## Deployment

The website is deployed to a private Vercel staging
environment for development and client review.

Deployments are integrated with the GitHub repository.

Public access and search engine indexing remain
restricted during development.

For configuration and deployment details, see the
[Deployment Documentation](docs/deployment.md).

## Project Structure

```text
alejandro-moreno-web/
├── .github/
│   └── workflows/
│       └── ci.yml
├── docs/
│   ├── accessibility-review.md
│   ├── dependency-audit.md
│   ├── deployment.md
│   ├── handover.md
│   ├── maintenance.md
│   ├── privacy-review.md
│   ├── production-deployment.md
│   ├── security.md
│   ├── seo-configuration.md
│   ├── technical-documentation.md
│   └── testing.md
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
│   │   ├── assessment.ts
│   │   ├── contact.ts
│   │   ├── method.ts
│   │   ├── navigation.ts
│   │   ├── plans.ts
│   │   ├── problems.ts
│   │   ├── services.ts
│   │   ├── site.ts
│   │   ├── structured-data.ts
│   │   └── testimonials.ts
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── LegalLayout.astro
│   ├── pages/
│   │   ├── aviso-legal.astro
│   │   ├── cookies.astro
│   │   ├── index.astro
│   │   ├── privacidad.astro
│   │   └── robots.txt.ts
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
├── tests/
│   └── e2e/
│       ├── accessibility.spec.ts
│       ├── contact.spec.ts
│       ├── home.spec.ts
│       ├── legal-pages.spec.ts
│       ├── navigation.spec.ts
│       ├── progressive-enhancement.spec.ts
│       ├── responsive.spec.ts
│       ├── security.spec.ts
│       ├── seo.spec.ts
│       └── video-consent.spec.ts
├── .env.example
├── .gitignore
├── astro.config.mjs
├── package-lock.json
├── package.json
├── playwright.config.ts
├── tsconfig.json
├── README.md
└── vercel.json
```

## Security and Limitations

Security controls are documented in the
[Security Documentation](docs/security.md).

Dependency audit findings are documented in the
[Dependency Audit](docs/dependency-audit.md).

External video content requires explicit consent
before the embedded player is loaded.

Video thumbnails and typography are hosted locally.

Privacy controls and pending production requirements
are documented in the
[Privacy Review](docs/privacy-review.md).

Manual accessibility validation is documented in the
[Accessibility Review](docs/accessibility-review.md)

The review does not constitute a complete WCAG
compliance assessment.

The production domain, hosting configuration,
outstanding dependency vulnerabilities and legal
requirements must be reviewed before deployment.

HTTP security headers have been validated locally
and must be configured on the production platform.

The current version is not intended for production
deployment.

## Technical Documentation

- [Technical Documentation](docs/technical-documentation.md)
- [Maintenance Guide](docs/maintenance.md)
- [Production Deployment Guide](docs/production-deployment.md)
- [Project Handover](docs/handover.md)

## Project Status

Development completed for protected staging and
client handover.

Public production deployment remains pending.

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
- [x] Reading progress and active section navigation.
- [x] Scroll-triggered animations and image parallax.
- [x] Visual refinement.
- [x] Redesigned video preview.
- [x] Responsive design and manual accessibility validation.
- [x] Progressive enhancement.
- [x] Custom favicon.
- [x] Technical SEO foundation.
- [x] Centralized metadata and structured data.
- [x] Conditional sitemap and robots.txt generation.
- [x] Draft legal pages.
- [x] External video consent mechanism.
- [x] Conditional assessment questionnaire integration.
- [x] Content Security Policy.
- [x] Local HTTP security header validation.
- [x] SEO, privacy and security documentation.
- [x] Protected Vercel staging deployment.
- [x] Staging security header validation.
- [X] Automated accessibility testing.
- [x] Automated functional testing.
- [x] Performance testing.
- [x] Mobile layout stability optimization.
- [x] Testing and performance documentation.
- [x] Continuous integration workflow configuration.
- [x] Continuous integration verification.
- [x] Final technical documentation.
- [ ] Dependency vulnerability remediation.
- [ ] Final legal and privacy review.
- [ ] Domain and hosting configuration.
- [ ] Production deployment.

## Author

**Salvador Caro**

Developed by salviiicv.

Systems and Network Administration (ASIR) student.

## License

This repository is intended for portfolio and
technical reference purposes.

No open-source license is granted.

Client-specific content and assets remain subject
to their respective rights and permissions.