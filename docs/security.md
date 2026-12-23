# Web Security

## Content Security Policy

The project uses Astro's native CSP implementation.

Security controls include:

- SHA-256 script hashes.
- Same-origin images, fonts and styles.
- Restricted external iframe sources.
- Disabled embedded objects.
- Restricted form submissions.
- No unsafe-inline or unsafe-eval directives.

## HTTP Security Headers

- X-Content-Type-Options.
- X-Frame-Options.
- Referrer-Policy.
- Permissions-Policy.
- Content-Security-Policy (frame-ancestors).

## Validation

All four HTML pages were checked using the
local production preview server.

The checks verified successful HTTP responses,
CSP presence, frame protection and noindex.

## Production Considerations

HTTP security headers must also be configured
on the selected hosting platform.

HTTPS and HSTS configuration are pending until
the production infrastructure is selected.

Outstanding dependency vulnerabilities are tracked
in docs/dependency-audit.md.