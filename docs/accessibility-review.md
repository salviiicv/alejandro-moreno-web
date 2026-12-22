# Accessibility Review

## Manual Validation

- Responsive layouts tested.
- Keyboard navigation verified.
- Skip-to-content link implemented.
- Mobile navigation fallback without JavaScript.
- Accessible video preview links.
- Reduced-motion preference support.

## Color Contrast

The affected headings were evaluated using their
computer foreground and background colors.

| Element | Contrast radio |
|---------|----------------|
| Hero heading | At least 11.52:1 |
| Hero highlighting text | At least 4.55:1 |
| Method heading | 15.66:1 |
| Method highlighting text | 6.19:1 |

Hero values are conservative estimates based on
the configured background gradients.

## Known Limitations

Firefox Accessibility Inspector produces inconsistent
contrast warnings during repeated assessments.

The Astro development toolbar also generated a
keyboard-related warning that was absent form the
production preview.

Further automated accessibility testing is planned.

This review does not constitute a complete WCAG
compliance assessment.