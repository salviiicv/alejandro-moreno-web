# Deployment

## Staging Environment

The project uses Vercel as a private staging
environment for development and client review.

| Setting | Value |
|---------|-------|
| Framework | Astro |
| Rendering | Static |
| Install command | npm ci |
| Build command | npm run build |
| Output directory | dist |
| Repository | Private GitHub repository |

## Deployment Protection

- Vercel Authentication enabled.
- All deployments protected.
- Search engine indexing disabled.
- Assessment questionnaire disabled.
- WhatsApp configuration omitted.

The staging environment is intended exclusively
for private, non-commercial demonstration.

## Security

HTTP security headers are configured in vercel.json.

Astro generates the Content Security Policy
during the build process.

## Validation

- Deployment completed successfully.
- Unauthenticated access restricted.
- HTTP security headers verified.
- Functional browser checks passed.

## Production Requirements

- Final client approval.
- Dependency security review.
- Legal and privacy review.
- Appropriate hosting plan.
- Production domain configuration.
- Contact and indexing configuration.
- Final deployment validation.