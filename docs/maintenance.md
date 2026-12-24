# Maintenance Guide

## 1. Local Development

Install project dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

## 2. Content Management

Website content should be updated through the
corresponding components and configuration files.

| File | Content |
|------|---------|
| src/data/site.ts | Website metadata |
| src/data/contact.ts | Contact messages |
| src/data/services.ts | Training services |
| src/data/plans.ts | Training plans |
| src/data/testimonials.ts | Client testimonials |
| src/data/assessment.ts | Assessment questionnaire |
| src/components/About.astro | Professional introduction |
| src/components/Hero.astro | Main introduction |
| src/assets/ | Website images |

Client information and testimonial assets must be
reviewed and authorized before publication.

## 3. Dependency Maintenance

Check for outdated dependencies:

```bash
npm outdated
```

Review dependency security findings:

```bash
npm audit
```

Dependency updates must be reviewed before installation.

Avoid forced dependency updates that introduce
breaking changes without compatibility validation.

## 4. Change Validation

Run static analysis:

```bash
npm run check
```

Execute automated tests:

```bash
npm run test:e2e
```

Generate the production build:

```bash
npm run build
```

Preview the generated website:

```bash
npm run preview
```

## 5. Version Control Workflow

Create a dedicated development branch for changes.

Validate the changes locally before committing them.

Submit a pull request and wait for successful
continuous integration before merging into main.

Significant updates should be documented through
versioned GitHub releases.

## 6. Deployment Maintenance

Production deployments should use validated
commits from the main branch.

After deployment, verify:

- Website availability.
- HTTPS configuration.
- Navigation and responsive layouts.
- Contact links.
- External video consent.
- Security headers.
- Search engine indexing configuration.
- Legal page availability.

## 7. Account Ownership

The client should retain control of the production
domain, hosting account and billing information.

Administrative access should be granted individually.

Private credentials and recovery information must
never be committed to the repository.

## 8. Periodic Maintenance

Review the following items regularly:

- Dependency security updates.
- Domain renewal.
- Hosting configuration.
- Website contact information.
- Professional service information.
- Legal and privacy documentation.
- Performance and accessibility.
- Automated test results.

## 9. Recovery

If a deployment introduces a regression, restore
the previous validated deployment or revert the
corresponding Git commit.

Preserve the source repository and version history
as the primary recovery mechanism.