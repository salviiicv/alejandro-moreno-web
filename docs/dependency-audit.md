# Dependency Audit

## 2026-12-22

### Findings

- Four moderate severity dependency findings.
- Affected package: css-what 7.0.0.
- Dependency chain: Astro, SVGO, css-select and css-what.
- Patched css-what version: 8.1.0.

### Decision

Avoid forced framework downgrades and unsupported
major dependency overrides.

Development uses trusted local source files and assets.

### Follow-up

Review upstream dependency updates and repeat the
security audit before production deployment.

### References

- GHSA-4x64-245j-54h4
- GHSA-2xp8-p559-r942
- GHSA-9j36-46c5-8qff