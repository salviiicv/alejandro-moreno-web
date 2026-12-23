import { test, expect } from "@playwright/test";

const viewportWidths = [320, 375, 768, 1024, 1440];

for (const width of viewportWidths) {
    test(`homepage has no horizontal overflow at ${width}px`, async ({ page }) => {
        await page.setViewportSize({
            width,
            height: 900,
        });

        await page.emulateMedia({
            reducedMotion: "reduce",
        });

        await page.goto("/");

        await page.evaluate(async () => {
            await document.fonts.ready;
        });

        const dimensions = await page.evaluate(() => ({
            viewport: document.documentElement.clientWidth,
            content: document.documentElement.scrollWidth,
        }));

        expect(dimensions.content)
            .toBeLessThanOrEqual(dimensions.viewport + 1);
    });
}