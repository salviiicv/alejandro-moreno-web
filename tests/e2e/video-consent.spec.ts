import { test, expect } from "@playwright/test";

test("external videos remain blocked without consent", async ({ page, baseURL }) => {
    const externalRequests: string[] = [];
    const localOrigin = new URL(baseURL!).origin;

    await page.route("**/*", async (route) => {
        const url = new URL(route.request().url());

        if (url.origin !== localOrigin) {
            externalRequests.push(url.href);
            await route.abort();
            return;
        }

        await route.continue();
    });

    await page.goto("/");

    const video = page.locator("[data-video-embed]").first();
    const trigger = video.locator(".video-trigger");
    const dialog = video.locator("dialog");

    await expect(video.locator("iframe")).toHaveCount(0);

    await trigger.click();
    await expect(dialog).toBeVisible();

    await expect(video.locator("iframe")).toHaveCount(0);

    await dialog.getByRole("button", {
        name: "Cancelar",
    }).click();

    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(video.locator("iframe")).toHaveCount(0);

    expect(externalRequests).toEqual([]);
});

test("accepted videos load and can be dismissed", async ({ page, baseURL }) => {
    const localOrigin = new URL(baseURL!).origin;

    await page.emulateMedia({
        reducedMotion: "reduce",
    });

    await page.route("**/*", async (route) => {
        const url = new URL(route.request().url());

        if (url.origin === localOrigin) {
            await route.continue();
        } else if (url.origin === "https://www.youtube-nocookie.com") {
            await route.fulfill({
                status: 200,
                contentType: "text/html",
                body: "<html><body>Mock video player</body></html>",
            });
        } else {
            await route.abort();
        }
    });

    await page.goto("/");

    const video = page.locator("[data-video-embed]").first();
    const trigger = video.locator(".video-trigger");
    const dialog = video.locator("dialog");
    const closeButton = page.locator("[data-video-close]").first();

    await trigger.click();

    await dialog.getByRole("button", {
        name: "Aceptar y reproducir",
    }).click();

    await expect(video.locator("iframe")).toHaveCount(1);

    await expect(video.locator("iframe")).toHaveAttribute(
        "src",
        /^https:\/\/www\.youtube-nocookie\.com\/embed\//
    );

    await expect(video.frameLocator("iframe")
        .getByText("Mock video player")).toBeVisible();

    await expect(closeButton).toBeVisible();

    await closeButton.click();

    await expect(video.locator("iframe")).toHaveCount(0);
    await expect(trigger).toBeVisible();
    await expect(trigger).toBeFocused();
    await expect(closeButton).toBeHidden();
});