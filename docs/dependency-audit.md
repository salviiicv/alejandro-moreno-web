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

## Dependency Audit Update - 2026-12-23

The dependency audit currently reports five vulnerabilities:

- Three moderate severity vulnerabilities.
- Two high severity vulnerabilities.

Affected transitive dependencies include:

- css-what 7.0.0.
- domutils 3.2.2.

The latest available Astro and SVGO versiones still
depend on affected dependency versions.

Forced dependency overrides and automatic major
version downgrades have not been applied to avoid
introducing unverified compatibility issues.

### Mitigation

- Continue development in a controlled local environment.
- Process only trusted project assets and content.
- Monitor upstream security updates.
- Repeat dependency audits before production deployment.

### Status

Unresolved. Production deployment requires an
additional security review.

## Final Development Review - December 24, 2026

A new dependency audit was performed before
the final project handover.

### Audit Results

- Moderate vulnerabilities: 3.
- High vulnerabilities: 2.
- Total reported vulnerabilities: 5.

### Dependency Versions

| Dependency | Installed Version |
|------------|-------------------|
| Astro | 7.5.3 |
| SVGO | 4.1.0 |
| css-select | 6.0.0 |
| css-what | 7.0.0 |
| domutils | 3.2.2 |

### Resolution Status

No compatible Astro update resolving the reported
dependency vulnerabilities was identified.

Forced dependency downgrades and unrelated major
version upgrades have not been applied.

The project remains in a protected staging environment
and uses trusted local assets.

The outstanding findings require further review and
remediation before public production deployment.

Status: Unresolved.