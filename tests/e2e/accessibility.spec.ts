import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = [
    "/",
    "/aviso-legal/",
    "/privacidad/",
    "/cookies/",
];

for (const path of pages) {
    test(`${path} has no automatically detectable accessibility violations`, async ({ page }) => {
        await page.emulateMedia({
            reducedMotion: "reduce",
        });

        await page.goto(path);

        await page.evaluate(async () => {
            await document.fonts.ready;
        });

        const results = await new AxeBuilder({ page })
            .withTags([
                "wcag2a",
                "wcag2aa",
                "wcag21a",
                "wcag21aa",
                "wcag22aa",
            ])
            .analyze();

        expect(results.violations).toEqual([]);
    });
}