# SEO Configuration

## Implemented Features

- Centralized site metadata.
- Page title and description.
- Open Graph and Twitter metadata.
- JSON-LD structured data.
- Local service area information.
- Conditional canonical URLs.
- Automatic XML sitemap generation.
- Dynamic robots.txt generation.
- Configurable search engine indexing.

## Domain Configuration

The production domain is configured through the
SITE_URL environment variable.

Only valid HTTPS origins are accepted.

Canonical URLs and XML sitemaps are generated
when a domain is configured.

## Indexing Policy

Search engine indexing is disabled during development.

The indexing policy is managed in:

src/data/site.ts

The noindex directory is not an access control mechanism.

## Validation

- Static code validation passed.
- Production build passed.
- Sitemap generation tested.
- robots.txt generation verified.

## Pending Production Configuration

- Register and configure the production domain.
- Configure social sharing images.
- Enable indexing after final approval.
- Verify the website in Google Search Console.