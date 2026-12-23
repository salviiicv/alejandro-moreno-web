# Automated Testing

## Overview

The project uses Playwright for end-to-end testing and
axe-core for automated accessibility validation.

Tests run against a locally generated production build
rather than the development server.

## Test Coverage

| Category | Test Cases |
|----------|-----------:|
| Homepage | 1 |
| Navigation | 2 |
| Responsive layouts | 5 |
| Legal pages | 3 |
| Video consent | 2 |
| Security controls | 4 |
| SEO | 2 |
| Contact configuration | 2 |
| Progressive enhancement | 2 |
| Accessibility | 4 |
| Total | 27 |

Each test case runs in Chromium and Firefox, producing
54 test executions.

## Running Tests

Install the required browsers:

```bash
npx playwright install chromium firefox
```

Run static analysis:

```bash
npm run check
```

Execute the complete test suite:

```bash
npm run test:e2e
```

Open the HTML test report:

```bash
npx playwright show-report
```

The test configuration automatically builds the website
and starts a local preview server on port 4330.

External video requests are intercepted during video
integration tests.

Contact information and domain-dependent configuration
are disabled in the test environment.

Run a normal production build again after testing to
restore the intended deployment configuration.

## Validation Results

Validation performed on December 23, 2026.

- Static analysis: 53 files checked.
- Errors: 0.
- Warnings: 0.
- Automated test executions: 54 passed.
- Execution time: 31.5 seconds.
- GitHub Actions continuous integration: passed

## Performance Audit

Lighthouse 13.6.0 was used to evaluate the locally
generated production build with mobile emulation.

| Category | Initial Score | Final Score |
|----------|--------------:|------------:|
| Performance | 91 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 66 | 66 |

### Final Performance Metrics

| Metric | Result |
|--------|-------:|
| First Contentful Paint | 1.1 s |
| Largest Contentful Paint | 1.1 s |
| Total Blocking Time | 0 ms |
| Speed Index | 1.1 s |
| Cumulative Layout Shift | 0.018 |
| Transferred resources | 99 KiB |

The mobile navigation fallback was refined to prevent
layout shifts during JavaScript initialization.

The initial CLS of 0.196 was reduced to 0.018.

The SEO score is intentionally affected by the noindex
directive used during pre-production development.

## Continuous Integration

A GitHub Actions workflow is configured to perform
validation on pushes and pull requests targeting main.

The workflow checks:

- Reproducible dependency installation.
- Static code analysis.
- Production build generation.
- Playwright browser compatibility.
- Automated accessibility validation.
- Test stability.

## Known Limitations

- Automated accessibility tests do not establish full
  WCAG compliance.
- Lighthouse results are local laboratory measurements.
- Responsive tests emulate viewport sizes rather than
  physical mobile devices.
- WebKit is not included in the automated test suite.
- External video playback is simulated in automated tests.
- Production deployment requires additional validation.
- Dependency audit findings remain documented separately.