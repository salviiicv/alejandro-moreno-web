# Technical Documentation

## 1. Project Overview

Alejandro Moreno Web is a static website developed
for a personal training business using Astro,
TypeScript and modular CSS.

The project provides a maintainable, responsive and
accessible website for presenting professional services,
training methodologies and client testimonials.

## 2. Architecture

The website uses Astro's static site generation
architecture.

```text
Source code
    |
    v
Astro build process
    |
    v
Static HTML, CSS, JavaScript and assets
    |
    v
Hosting platform
    |
    v
Client browser
```

No application server or database is required to
serve the generated website.

## 3. Technology Stack

| Technology | Purpose |
|------------|---------|
| Astro | Static website generation |
| TypeScript | Typed application logic |
| CSS | Styling and responsive layouts |
| Node.js | Development and build environment |
| Fontsource | Locally hosted typography |
| Playwright | End-to-end testing |
| axe-core | Automated accessibility testing |
| Lighthouse | Performance auditing |
| Git | Version control |
| GitHub Actions | Continuous integration |
| Vercel | Protected staging environment |

## 4. Component Architecture

The website is divided into reusable Astro components.

| Component | Responsibility |
|-----------|----------------|
| Navbar | Responsive navigation |
| Hero | Main website introduction |
| Problems | Client needs and challenges |
| Method | Training methodology comparison |
| Testimonials | Client experiences |
| VideoEmbed | External video consent and playback |
| About | Professional introduction |
| Services | Available training services |
| Plans | Training modalities |
| Offer | Initial assessment |
| Contact | Contact information |
| ContactButton | Reusable contact action |
| StickyContact | Mobile contact action |
| ScrollProgress | Reading progress indicator |
| Footer | Legal navigation and attribution |

Shared layouts provide consistent metadata, typography
and page structure.

## 5. Configuration Management

Website content and configuration are centralized
in TypeScript modules under `src/data/`.

Environment variables configure deployment-specific
values.

| Variable | Purpose |
|----------|---------|
| PUBLIC_WHATSAPP_NUMBER | Public contact number |
| SITE_URL | Production website origin |

Local environment files are excluded from Git.

The production domain and contact information must
be configured before the public launch.

## 6. Build Process

Install reproducible dependencies:

```bash
npm ci
```

Validate source code:

```bash
npm run check
```

Generate the static website:

```bash
npm run build
```

The production build is generated in `dist/`.

Astro processes components, bundles styles and scripts,
and generates optimized image assets.

The resulting files can be served by a static
hosting platform.

## 7. Client-Side Functionality

TypeScript modules implement browser-side interactions:

- Responsive navigation.
- Active section highlighting.
- Keyboard menu dismissal.
- Reading progress tracking.
- Scroll-triggered animations.
- Desktop image parallax.
- External video consent and dismissal.

The website uses progressive enhancement to preserve
essential content and navigation without JavaScript.

## 8. Performance Design

Performance optimizations include:

- Static HTML generation.
- Locally hosted fonts.
- Optimized WebP images.
- Lazy-loaded images.
- Deferred external video loading.
- Frame-scheduled scroll updates.
- Stable mobile navigation initialization.

The final local mobile Lighthouse audit achieved a
performance score of 100 and a CLS of 0.018.

These results represent laboratory measurements,
not guaranteed real-world performance.

## 9. Accessibility Design

Accessibility improvements include:

- Semantic HTML.
- Accessible navigation labels.
- Keyboard navigation and visible focus indicators.
- Skip-to-content navigation.
- Reduced-motion preference support.
- Accessible video consent dialogs.
- Responsive layout validation.
- Automated axe-core checks.

Automated and manual checks do not constitute a
complete WCAG compliance assessment.

## 10. Security and Privacy

The website implements the following controls:

- Hash-based Content Security Policy.
- HTTP security headers.
- Restricted external resource loading.
- Explicit consent before loading embedded videos.
- Conditional assessment questionnaire availability.
- Local environment file exclusion.
- Protected staging deployments.
- Disabled search engine indexing during development.

Hosting-specific security headers must be validated
on the final deployment platform.

The website does not implement its own authentication,
payment processing or customer database.

External services require independent privacy review.

Outstanding dependency security findings are documented
in [Dependency Audit](dependency-audit.md).

## 11. Search Engine Optimization

SEO configuration includes:

- Centralized page metadata.
- Open Graph metadata.
- JSON-LD structured data.
- Conditional canonical URLs.
- XML sitemap generation.
- Dynamic robots.txt generation.
- Configurable indexing policy.

Search engine indexing remains disabled until
production requirements have been completed.

## 12. Automated Testing

The project contains 27 automated test cases covering
website functionality, accessibility, responsive layouts,
security, privacy and SEO.

Each test case runs in Chromium and Firefox.

```bash
npm run test:e2e
```

The latest complete local validation produced
54 successful test executions.

Further details are available in
[Testing Documentation](testing.md).

## 13. Continuous Integration

GitHub Actions automatically validates pull requests
and pushes targeting the main branch.

The workflow performs:

1. Dependency installation.
2. Static code analysis.
3. Playwright browser installation.
4. Production build generation.
5. Automated browser testing.

Failed or unstable tests cause the workflow to fail.

## 14. Deployment Architecture

The current website is hosted in a protected
Vercel staging environment for client review.

Cloudflare Workers Static Assets is a proposed
production hosting platform.

The final deployment requires a registered domain,
appropriate DNS configuration, HTTPS and validation
of the hosting-specific security controls.

## 15. Known Limitations

- Production domain configuration remains pending.
- Legal documents require professional review.
- The assessment questionnaire remains disabled.
- Dependency security findings require remediation.
- Real-world performance has not yet been measured.
- Automated browser testing does not include WebKit.
- Production deployment requires client authorization
  and final operational validation.

## 16. Maintenance

Future changes should be developed in separate Git
branches and validated through pull requests.

Source code changes must pass static analysis and
automated testing before integration into main.

Project configuration, contact details, service
information and security dependencies must be reviewed
periodically.