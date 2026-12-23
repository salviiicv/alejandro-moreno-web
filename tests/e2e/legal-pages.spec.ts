import { test, expect } from "@playwright/test";

const legalPages = [
    {
        path: "/aviso-legal/",
        link: "Aviso legal",
        title: "Aviso legal",
    },
    {
        path: "/privacidad/",
        link: "Privacidad",
        title: "Política de privacidad",
    },
    {
        path: "/cookies/",
        link: "Cookies",
        title: "Política de cookies",
    },
];

for (const legalPage of legalPages) {
    test(`${legalPage.title} is accessible from the footer`, async ({ page }) => {
        await page.emulateMedia({
            reducedMotion: "reduce",
        });

        await page.goto("/");

        const homeUrl = page.url();

        await page.getByRole("navigation", {
            name: "Información legal",
        }).getByRole("link", {
            name: legalPage.link,
            exact: true,
        }).click();

        await expect(page)
            .toHaveURL(new URL(legalPage.path, homeUrl).href);

        await expect(page.getByRole("heading", {
            level: 1,
            name: legalPage.title,
        })).toBeVisible();

        await expect(page.getByText(
            "Documento provisional pendiente de revisión."
        )).toBeVisible();

        await page.getByRole("link", {
            name: /Volver al inicio/i,
        }).click();

        await expect(page).toHaveURL(homeUrl);
    });
}