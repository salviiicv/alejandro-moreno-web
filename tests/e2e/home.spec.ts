import { test, expect } from "@playwright/test";

test("homepage loads successfully", async ({ page }) => {
    const response = await page.goto("/");

    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle(/Alejandro Moreno/);

    await expect(page.locator("html"))
        .toHaveAttribute("lang", "es");

    await expect(page.getByRole("heading", { level: 1 }))
        .toBeVisible();

    await expect(page.getByRole("navigation", {
        name: "Navegación principal",
    })).toBeVisible();
});