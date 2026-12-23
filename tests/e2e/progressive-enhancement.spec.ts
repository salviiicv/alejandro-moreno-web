import { test, expect } from "@playwright/test";

test.describe("JavaScript disabled", () => {
    test.use({
        javaScriptEnabled: false,
    });

    test("essential navigation and video fallback remain available", async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto("/");

        await expect(page.locator("#nav-links")).toBeVisible();
        await expect(page.locator("#nav-toggle")).toBeHidden();

        const videoLink = page.locator(
            "[data-video-embed] .video-trigger"
        ).first();

        await expect(videoLink).toBeVisible();

        await expect(videoLink).toHaveAttribute(
            "href",
            /^https:\/\/www\.youtube\.com\/watch\?v=/
        );

        await expect(page.locator("[data-video-embed] iframe"))
            .toHaveCount(0);
    });
});

test("skip link moves keyboard focus to main content", async ({ page }) => {
    await page.goto("/");

    await page.keyboard.press("Tab");

    await expect(page.locator(".skip-link")).toBeFocused();

    await page.keyboard.press("Enter");

    await expect(page.locator("main#inicio")).toBeFocused();
});