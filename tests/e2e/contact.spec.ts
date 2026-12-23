import { test, expect } from "@playwright/test";

test("assessment questionnaire remains disabled", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator(
        'a[href*="forms.gle"], a[href*="docs.google.com/forms"]'
    )).toHaveCount(0);

    await expect(page.locator(
        'form:not([method="dialog"])'
    )).toHaveCount(0);
});

test("contact links use fallback without a WhatsApp number", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator('a[href^="https://wa.me/"]'))
        .toHaveCount(0);

    await expect(page.locator(".hero .contact-button"))
        .toHaveAttribute("href", "#contacto");

    await expect(page.locator("#contacto"))
        .toHaveCount(1);
});