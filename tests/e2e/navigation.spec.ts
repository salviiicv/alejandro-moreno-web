import { test, expect } from "@playwright/test";

test("navigation links point to existing sections", async ({ page }) => {
    await page.goto("/");

    const links = await page.locator("#nav-links a")
        .evaluateAll((anchors) =>
            anchors.map((anchor) => anchor.getAttribute("href"))
        );

    expect(links.length).toBeGreaterThan(0);

    for (const href of links) {
        expect(href).toMatch(/^#[a-z0-9-]+$/);

        await expect(page.locator(href!)).toHaveCount(1);
    }
});

test("mobile navigation supports keyboard dismissal", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const toggle = page.locator("#nav-toggle");
    const menu = page.locator("#nav-links");

    await expect(toggle).toBeVisible();
    await expect(menu).toBeHidden();

    await toggle.click();

    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(menu).toBeVisible();

    await page.keyboard.press("Escape");

    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toBeHidden();
    await expect(toggle).toBeFocused();
});